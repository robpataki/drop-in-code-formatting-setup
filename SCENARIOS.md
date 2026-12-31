# Formatting scenarios

The following scenarios cover all requirements set from the perspective of developers and coding agents.

## 1. Code editor format highlighter

- As a developer
- When I edit a file in my IDE
- And there is an issue with the file's formatting
- Then I can my IDE highlighting the issue

## 2. Code editor format on save

- As a developer
- When I have a file open in my IDE with any formatting issues
- And I save the file
- Then my IDE automatically fixes the formatting issues

## 3. Code editor format on save - fenced code blocks in markdown

- As a developer
- When I have a markdown file open
- And I have a fenced code block
- And the code block's contents aren't formatted according to the project's configuration
- And I save the file
- Then my IDE automatically fixes the code block's formatting issues

## 4. Coding agent format after edit

- As a coding agent
- When I edit a file
- And the file has formatting issues
- When I attempt to save a file
- The formatting issues are fixed automatically before the file is saved

## 5. Protect commits from new formatting issues: local

- As a developer or coding agent
- When I attempt to commit staged changes to Git's history
- And any of the staged files contain formatting issues
- Then my commit is rejected
- And I can see a message clearly stating which file had formatting issues and what I have to do to fix those issues

## 6. Protect target branch from new formatting issues: CI – Pass

- As a developer or coding agent
- When I raise a new pull request, or update an existing one
- Then a "format:check" pipeline job runs automatically on the entire codebase
- And the job passes when the checks finished with 0 formatting issues detected

## 7. Protect target branch from new formatting issues: CI – Fail

- As a developer or coding agent
- When I raise a new pull request, or update an existing one
- Then a "format:check" pipeline job runs automatically on the entire codebase
- And the job fails when the checks detected more than 0 formatting issues
- And I can see a message clearly stating which files had formatting issues and what I have to do to fix them

## 8. Formatting standards are well documented and implemented

- As a developer or coding agent
- When I read the project's README file
- Then I understand what the code formatting standards are, how they are implemented
- And I it is clear to me where things should be updated when a formatting configuration change needs to be made

## 9. Consistent line endings: Windows

- As a developer or coding agent working on Windows
- When I save an existing file
- Then I don't see file changes (especially no line ending related ones) showing in Git
