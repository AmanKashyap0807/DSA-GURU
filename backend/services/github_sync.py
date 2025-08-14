from github import Github
from models import db, Problem
import os
import pandas as pd
import io
import re # Import the regular expression module

def sync_github_repo():
    token = os.getenv('GITHUB_TOKEN')
    repo_owner = os.getenv('GITHUB_REPO_OWNER')
    repo_name = os.getenv('GITHUB_REPO_NAME')
    
    if not all([token, repo_owner, repo_name]):
        print("Error: GitHub environment variables (GITHUB_TOKEN, GITHUB_REPO_OWNER, GITHUB_REPO_NAME) are not set.")
        return

    print("Starting GitHub sync...")
    try:
        g = Github(token)
        repo = g.get_repo(f"{repo_owner}/{repo_name}")
        contents = repo.get_contents("")
        print(f"Found {len(contents)} items in the root of the repo.")
    except Exception as e:
        print(f"Error accessing GitHub repository: {e}")
        return

    for content in contents:
        if content.type == "dir":
            company = content.name
            print(f"Processing company folder: {company}")
            try:
                # Get all files in the company directory to find the CSV file case-insensitively
                company_files = repo.get_contents(content.path)
                found_csv = False

                for file in company_files:
                    # Use regex to find files ending with 'all.csv' (e.g., 'All.csv', '5.All.csv')
                    if re.search(r'all\.csv$', file.name, re.IGNORECASE):
                        found_csv = True
                        print(f"  Found {file.name} for {company}. Processing...")
                        try:
                            csv_content = file.decoded_content.decode('utf-8')
                            df = pd.read_csv(io.StringIO(csv_content))

                            if 'Title' not in df.columns or 'Link' not in df.columns:
                                print(f"  [SKIP] {file.name} for {company} is missing 'Title' or 'Link' column.")
                                continue

                            for index, row in df.iterrows():
                                title = row.get('Title')
                                link = row.get('Link')

                                if not title or not pd.notna(title) or not link or not pd.notna(link):
                                    print(f"  [SKIP] Row {index} in {company}/{file.name} has missing Title or Link.")
                                    continue
                                
                                problem_id = f"{company}/{str(title).strip()}"

                                exists = Problem.query.get(problem_id)
                                if not exists:
                                    new_problem = Problem(
                                        id=problem_id,
                                        company=company,
                                        title=str(title).strip(),
                                        link=str(link).strip()
                                    )
                                    db.session.add(new_problem)
                                    print(f"    [ADD] Added new problem: {title}")
                        except Exception as e:
                            print(f"  [ERROR] Could not process {company}/{file.name}: {e}")
                        
                        # Found and processed the file, so we can stop looking in this folder
                        break
                
                if not found_csv:
                    print(f"  [INFO] No file ending with 'all.csv' found in folder '{company}'.")

            except Exception as e:
                print(f"  [ERROR] Could not list contents of folder '{company}': {e}")

    try:
        db.session.commit()
        print("GitHub sync complete. Database has been updated.")
    except Exception as e:
        print(f"Error committing changes to the database: {e}")
        db.session.rollback()