# Project Context: GitHub User Activity

This project is a CLI tool to fetch and display the recent activity of a GitHub user.

## Tech Stack
- Language: Node.js (JavaScript)
- Package Manager: npm
- CLI Parsing: Built-in `process.argv`
- HTTP Client: Built-in `fetch`

## Architecture
- Single-purpose CLI tool.
- Entry point: `index.js`.
- Logic: Fetch events from GitHub API and display formatted output in the terminal.

## Plan
- Current focus: Removing third-party dependencies and migrating to built-in modules.
- Key Task: Fetching user events via `https://api.github.com/users/<username>/events`.

## Testing
Always use the following npm scripts to test the application:
- `npm run test1` (tests with 'Professor-Nabil')
- `npm run test2` (tests with 'kamranahmedse')
- `npm run test:formatter` (runs formatting tests)

## Rules
- Every time you can edit GEMINI.md, PLAN.md, and TODO.md files as you want.
- We will use git for version control following Best Practices for Commit Messages.

## Active State
- MVP definition approved.
- Technical strategy defined and approved.
- Currently removing third-party dependencies.
