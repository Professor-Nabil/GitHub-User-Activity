const colors = {
  yellow: (text) => `\x1b[33m${text}\x1b[0m`,
  blue: (text) => `\x1b[34m${text}\x1b[0m`,
  green: (text) => `\x1b[32m${text}\x1b[0m`,
  white: (text) => `\x1b[37m${text}\x1b[0m`,
};

export function formatActivity(events) {
  if (!events || events.length === 0) {
    return colors.yellow('No recent activity found.');
  }

  return events.map(event => {
    switch (event.type) {
      case 'PushEvent':
        return colors.blue(`- Pushed to ${event.repo.name}`);
      case 'IssuesEvent':
        return colors.green(`- ${event.payload.action.charAt(0).toUpperCase() + event.payload.action.slice(1)} an issue in ${event.repo.name}`);
      case 'WatchEvent':
        return colors.yellow(`- Starred ${event.repo.name}`);
      default:
        return colors.white(`- ${event.type} in ${event.repo.name}`);
    }
  }).join('\n');
}
