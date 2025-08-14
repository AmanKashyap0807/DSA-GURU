from models import db, Problem, Revision, ExceptionDay
from datetime import datetime, timedelta
from sqlalchemy.sql.expression import func # Import for randomness

def get_today_problems(user_id, date=None):
    today = datetime.strptime(date, "%Y-%m-%d") if date else datetime.today()
    exception = ExceptionDay.query.filter_by(user_id=user_id, date=today).first()
    if exception and exception.type == 'exam':
        revision_limit = exception.revision_limit
        fresh_limit = 0
    else:
        revision_limit = 10 if today.weekday() >= 5 else 3
        fresh_limit = 5
    
    # OPTIMIZATION: Add randomness to fresh problem selection
    fresh = Problem.query.filter(~Problem.id.in_(
        db.session.query(Revision.problem_id).filter_by(user_id=user_id)
    )).order_by(func.random()).limit(fresh_limit).all()
    
    revisions = Revision.query.filter_by(user_id=user_id).filter(
        Revision.next_due <= today
    ).limit(revision_limit).all()
    return {
        "fresh": [p.id for p in fresh],
        "revisions": [r.problem_id for r in revisions]
    }

def mark_solved(problem_id, user_id, is_fresh):
    today = datetime.today()
    if is_fresh:
        rev = Revision(
            problem_id=problem_id,
            user_id=user_id,
            next_due=today + timedelta(days=1),
            interval=1
        )
        db.session.add(rev)
        p = Problem.query.get(problem_id)
        p.first_solved = today
    else:
        rev = Revision.query.filter_by(problem_id=problem_id, user_id=user_id).first()
        intervals = [1, 3, 7, 14, 30]
        idx = intervals.index(rev.interval) if rev.interval in intervals else 0
        new_interval = intervals[min(idx + 1, len(intervals) - 1)]
        rev.interval = new_interval
        rev.next_due = today + timedelta(days=new_interval)
        p = Problem.query.get(problem_id)
        p.last_revised = today
    db.session.commit()
    return "OK"

def add_exception(user_id, date, type, revision_limit=3):
    ex = ExceptionDay(
        user_id=user_id,
        date=datetime.strptime(date, "%Y-%m-%d"),
        type=type,
        revision_limit=revision_limit
    )
    db.session.add(ex)
    db.session.commit()
    return "OK"