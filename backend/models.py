import os
from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    daily_fresh_goal = db.Column(db.Integer, default=5)
    daily_revision_goal = db.Column(db.Integer, default=3)

class Problem(db.Model):
    id = db.Column(db.String(200), primary_key=True)  # GitHub path
    company = db.Column(db.String(50))
    title = db.Column(db.String(100))
    link = db.Column(db.String(200))
    first_solved = db.Column(db.DateTime, nullable=True)
    last_revised = db.Column(db.DateTime, nullable=True)

class Revision(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    problem_id = db.Column(db.String(200), db.ForeignKey('problem.id'))
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'))
    next_due = db.Column(db.DateTime)
    interval = db.Column(db.Integer, default=1)  # in days: 1,3,7,14,30

class ExceptionDay(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'))
    date = db.Column(db.DateTime)
    type = db.Column(db.String(10))  # 'exam' or 'busy'
    revision_limit = db.Column(db.Integer, default=3)

def init_db(app):
    # Ensure the db directory exists for local SQLite
    os.makedirs(os.path.join(app.root_path, 'db'), exist_ok=True)
    
    # Use production PostgreSQL URI if available, otherwise fall back to local SQLite
    default_sqlite_uri = 'sqlite:///' + os.path.join(app.root_path, 'db/database.db')
    database_uri = os.getenv('DATABASE_URL', default_sqlite_uri)
    
    # Heroku/Azure use "postgres://", but SQLAlchemy needs "postgresql://"
    if database_uri.startswith("postgres://"):
        database_uri = database_uri.replace("postgres://", "postgresql://", 1)

    app.config['SQLALCHEMY_DATABASE_URI'] = database_uri
    
    db.init_app(app)
    with app.app_context():
        db.create_all()
        # FIX: Create a default user if one doesn't exist.
        if not User.query.get(1):
            print("Creating default user...")
            default_user = User(id=1)
            db.session.add(default_user)
            db.session.commit()