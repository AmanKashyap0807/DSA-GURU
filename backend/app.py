from flask import Flask, request, jsonify
from flask_cors import CORS
from models import db, init_db
from services.github_sync import sync_github_repo
from services.scheduler import get_today_problems, add_exception, mark_solved

app = Flask(__name__)
CORS(app)
init_db(app)

@app.route('/api/daily-tasks', methods=['GET'])
def daily_tasks():
    user_id = request.args.get('user_id', 1)
    date = request.args.get('date')
    return jsonify(get_today_problems(user_id, date))

@app.route('/api/mark-solved', methods=['POST'])
def api_mark_solved():
    data = request.json
    return mark_solved(data['problem_id'], data['user_id'], data.get('is_fresh', False))

@app.route('/api/add-exception', methods=['POST'])
def api_add_exception():
    data = request.json
    return add_exception(data['user_id'], data['date'], data['type'], data.get('revision_limit', 3))

@app.route('/api/sync-github', methods=['POST'])
def api_sync_github():
    sync_github_repo()
    return "Sync complete", 200

if __name__ == "__main__":
    app.run(debug=True)