from github import Github
from models import db, Problem
import os

def sync_github_repo():
    token = os.getenv('GITHUB_TOKEN')
    repo_owner = os.getenv('GITHUB_REPO_OWNER')
    repo_name = os.getenv('GITHUB_REPO_NAME')
    g = Github(token)
    repo = g.get_repo(f"{repo_owner}/{repo_name}")
    contents = repo.get_contents("")
    for content in contents:
        if content.type == "dir":
            company = content.name
            problem_files = repo.get_contents(content.path)
            for file in problem_files:
                if file.name.endswith(".py"):
                    problem_id = f"{company}/{file.name}"
                    problem = Problem.query.get(problem_id)
                    if not problem:
                        problem = Problem(
                            id=problem_id,
                            company=company,
                            title=file.name[:-3],
                            link=file.html_url
                        )
                        db.session.add(problem)
    db.session.commit()