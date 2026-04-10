# GitHub User Activity

Use GitHub API to fetch user activity and display it in the terminal.

## Goal Definition

- **Core Problem:**
  simple command line interface (CLI)
  to fetch the recent activity of a GitHub user
  and display it in the terminal.

- **MVP (Minimum Viable Product):**
  - The application should run from the command line,
  - Accept the GitHub username as an argument,
  - fetch the user's recent activity using the GitHub API, and display it in the terminal.
  - The user should be able to:
    - Provide the GitHub username as an argument when running the CLI.

      ```bash
      github-activity <username>
      ```

    - Fetch the recent activity of the specified GitHub user using the GitHub API.
      You can use the following endpoint to fetch the user's activity:

      ```bash
      # https://api.github.com/users/<username>/events
      # Example: https://api.github.com/users/kamranahmedse/events
      ```

    - Display the fetched activity in the terminal.

      ```bash
      Output:
      - Pushed 3 commits to kamranahmedse/developer-roadmap
      - Opened a new issue in kamranahmedse/developer-roadmap
      - Starred kamranahmedse/developer-roadmap
      - ...
      ```

## Technical Strategy

- **Technology Stack:**
  - Language: Node.js (JavaScript)
  - Package Manager: npm
  - HTTP Client: `node-fetch` (simple and widely used)
  - CLI Argument Parsing: `commander` (easy to learn and standard for simple CLI tools)
- **Architecture:**
  - Single-purpose CLI tool.
  - Entry point: `index.js`.
  - API Interaction: Function logic for fetching events in `index.js` or a separate helper module.
- **External Dependencies:**
  - GitHub API (Public, no authentication required for basic public activity).
  - `node-fetch` (for API requests).
  - `commander` (for CLI argument handling).

## Actionable Planning

### 1. Decomposition (Tasks)

- [x] Initialize project (`package.json`, dependencies).
- [x] Implement CLI argument handling using `commander`.
- [x] Implement GitHub API fetcher using `node-fetch`.
- [x] Implement formatter to display events in the terminal.
- [x] Verification: Manual testing with known usernames.

### 2. Prioritization (MoSCoW)

- **Must have:**
  - Project setup.
  - Argument parsing.
  - API integration.
  - Basic display in terminal.
- **Should have:**
  - Error handling (e.g., user not found, rate limits).
- **Could have:**
  - Color-coded output.
- **Won't have:**
  - Authentication / OAuth.

### 3. Verification Strategy

- **Manual Verification:** Running `node index.js <username>` and comparing against browser output.
