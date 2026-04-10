#!/usr/bin/env node

import { Command } from 'commander';

const program = new Command();

program
  .name('github-activity')
  .description('Fetch the recent activity of a GitHub user')
  .version('1.0.0');

program
  .argument('<username>', 'GitHub username')
  .action((username) => {
    console.log(`Fetching activity for: ${username}`);
  });

program.parse();
