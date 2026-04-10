import chalk from 'chalk';

export function formatActivity(events) {
  if (!events || events.length === 0) {
    return chalk.yellow('No recent activity found.');
  }

  return events.map(event => {
    switch (event.type) {
      case 'PushEvent':
        return chalk.blue(`- Pushed to ${event.repo.name}`);
      case 'IssuesEvent':
        return chalk.green(`- ${event.payload.action.charAt(0).toUpperCase() + event.payload.action.slice(1)} an issue in ${event.repo.name}`);
      case 'WatchEvent':
        return chalk.yellow(`- Starred ${event.repo.name}`);
      default:
        return chalk.white(`- ${event.type} in ${event.repo.name}`);
    }
  }).join('\n');
}
