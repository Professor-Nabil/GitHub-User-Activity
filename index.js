#!/usr/bin/env node

import { Command } from 'commander';
import fetch from 'node-fetch';

const program = new Command();

function formatActivity(events) {
  if (!events || events.length === 0) {
    return 'No recent activity found.';
  }

  return events.map(event => {
    switch (event.type) {
      case 'PushEvent':
        const commitCount = event.payload.commits ? event.payload.commits.length : 0;
        return `- Pushed ${commitCount} commit(s) to ${event.repo.name}`;
      case 'IssuesEvent':
        return `- ${event.payload.action.charAt(0).toUpperCase() + event.payload.action.slice(1)} an issue in ${event.repo.name}`;
      case 'WatchEvent':
        return `- Starred ${event.repo.name}`;
      default:
        return `- ${event.type} in ${event.repo.name}`;
    }
  }).join('\n');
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

program
  .name('github-activity')
  .description('Fetch the recent activity of a GitHub user')
  .version('1.0.0');

program
  .argument('<username>', 'GitHub username')
  .action((username) => {
    fetchGitHubActivity(username);
  });

program.parse();
