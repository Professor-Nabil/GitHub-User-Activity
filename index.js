#!/usr/bin/env node

const args = process.argv.slice(2);
const username = args[0];

import { formatActivity } from './formatter.js';

if (!username) {
  console.error('Error: Please provide a GitHub username.');
  process.exit(1);
}

async function fetchGitHubActivity(username) {
  try {
    const response = await fetch(`https://api.github.com/users/${username}/events`);
    
    if (response.status === 404) {
      console.error(`Error: User '${username}' not found.`);
      return;
    }
    
    if (!response.ok) {
      console.error(`Error: Received status ${response.status} from GitHub API.`);
      return;
    }

    const data = await response.json();
    console.log(formatActivity(data));
  } catch (error) {
    console.error('Error fetching activity:', error.message);
  }
}

fetchGitHubActivity(username);
