from flask import Flask, request, jsonify
from flask_cors import CORS
from models import db, init_db, Problem, Revision, ExceptionDay, User
from services.github_sync import sync_github_repo
from services.scheduler import get_today_problems, add_exception, mark_solved
from datetime import datetime, timedelta
from dotenv import load_dotenv
from sqlalchemy import func, case, cast, Date

load_dotenv()  # Load environment variables from .env file

app = Flask(__name__)
CORS(app)
init_db(app)

@app.route('/api/daily-tasks', methods=['GET'])
def daily_tasks():
    user_id = int(request.args.get('user_id', 1))
    date = request.args.get('date')
    return jsonify(get_today_problems(user_id, date))

@app.route('/api/mark-solved', methods=['POST'])
def api_mark_solved():
    data = request.json
    return mark_solved(data['problem_id'], data.get('user_id', 1), data.get('is_fresh', False))

@app.route('/api/add-exception', methods=['POST'])
def api_add_exception():
    data = request.json
    return add_exception(data.get('user_id', 1), data['date'], data['type'], data.get('revision_limit', 3))

@app.route('/api/sync-github', methods=['POST'])
def api_sync_github():
    sync_github_repo()
    return "Sync complete", 200

# FIX: Use <path:problem_id> to allow slashes in the ID
@app.route('/api/problem/<path:problem_id>', methods=['GET'])
def api_problem(problem_id):
    p = Problem.query.get(problem_id)
    if not p:
        return jsonify({}), 404
    return jsonify({
        "id": p.id,
        "title": p.title,
        "link": p.link,
        "company": p.company,
        "first_solved": p.first_solved,
        "last_revised": p.last_revised
    })

# NEW: Endpoint for Target Practice mode
@app.route('/api/company/<company_name>/problems', methods=['GET'])
def api_company_problems(company_name):
    user_id = int(request.args.get('user_id', 1))
    
    # Get all solved problem IDs for the user
    solved_problem_ids = {rev.problem_id for rev in Revision.query.filter_by(user_id=user_id).all()}
    
    problems = Problem.query.filter_by(company=company_name).all()
    result = []
    for p in problems:
        result.append({
            "id": p.id,
            "title": p.title,
            "link": p.link,
            "is_solved": p.id in solved_problem_ids
        })
    return jsonify(result)

@app.route('/api/company-progress', methods=['GET'])
def api_company_progress():
    # OPTIMIZED: Get all company stats in a single query
    stats = db.session.query(
        Problem.company,
        func.count(Problem.id).label('total'),
        func.sum(case((Problem.first_solved.isnot(None), 1), else_=0)).label('solved')
    ).group_by(Problem.company).all()

    result = [
        {"company": company, "total": total, "solved": solved or 0}
        for company, total, solved in stats
    ]
    return jsonify(result)

@app.route('/api/streak', methods=['GET'])
def api_streak():
    user_id = int(request.args.get('user_id', 1))
    today = datetime.today().date()
    start_date = today - timedelta(days=29)

    # OPTIMIZED: Get all solved dates in one query
    first_solved_dates = db.session.query(Problem.first_solved).join(Revision).filter(
        Revision.user_id == user_id, Problem.first_solved >= start_date
    ).distinct().all()

    last_revised_dates = db.session.query(Problem.last_revised).join(Revision).filter(
        Revision.user_id == user_id, Problem.last_revised >= start_date
    ).distinct().all()

    solved_dates = set()
    for d in first_solved_dates + last_revised_dates:
        if d[0]:
            if isinstance(d[0], str):
                solved_dates.add(datetime.fromisoformat(d[0]).date())
            else:
                solved_dates.add(d[0].date() if hasattr(d[0], 'date') else d[0])

    streak = []
    for i in range(30):
        current_date = start_date + timedelta(days=i)
        streak.append({
            "date": current_date.strftime("%Y-%m-%d"),
            "completed": current_date in solved_dates
        })
    
    return jsonify(list(reversed(streak)))

@app.route('/api/skip', methods=['POST'])
def api_skip():
    data = request.json
    rev = Revision.query.filter_by(problem_id=data['problem_id'], user_id=data.get('user_id', 1)).first()
    if rev:
        rev.next_due = datetime.today() + timedelta(days=1)
        db.session.commit()
    return "OK"

@app.route('/api/note', methods=['POST'])
def api_note():
    data = request.json
    # For simplicity, just print/save note (implement Note model if needed)
    print(f"Note for problem {data['problem_id']}: {data['note']}")
    return "OK"

if __name__ == "__main__":
    app.run(debug=True)