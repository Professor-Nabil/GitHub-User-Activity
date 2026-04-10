#!/usr/bin/env node

import { Command } from 'commander';
import fetch from 'node-fetch';

const program = new Command();

import { formatActivity } from './formatter.js';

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
