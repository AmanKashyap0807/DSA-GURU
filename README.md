# DSA-GURU

## Overview

CodeFlow Master is an enhanced DSA preparation system with smart scheduling, revision tracking, and GitHub integration.  
It features daily goals, streak calendar, company-wise progress, and exam/busy day protocols.

## Architecture

- **Backend:** Flask (Python), SQLAlchemy, Cloud SQL (PostgreSQL)
- **Frontend:** React.js (Firebase Hosting)
- **Sync:** GitHub repo scanner for new problems
- **Deployment:** Google Cloud Run (backend), Firebase Hosting (frontend)

## Setup

1. **Backend**
   - Install dependencies:
     ```bash
     pip install flask flask-sqlalchemy flask-cors python-dotenv pygithub apscheduler psycopg2-binary
     ```
   - Configure `.env` with DB and GitHub credentials.
   - Run the Flask server:
     ```bash
     python backend/app.py
     ```

2. **Frontend**
   - Install dependencies:
     ```bash
     npm install
     ```
   - Start React app:
     ```bash
     npm start
     ```

3. **GitHub Sync**
   - Trigger sync via API or scheduler to update problems from your repo.

## Deployment

- Backend: Deploy to Google Cloud Run.
- Frontend: Deploy to Firebase Hosting.
- Use Cloud Scheduler for daily GitHub sync.

## Features

- Daily fresh/revision problem selection
- Company progress matrix
- Streak calendar
- Exam/busy day protocol
- Notes per problem
- Weekly report email