export function formatActivity(events) {
  if (!events || events.length === 0) {
    return 'No recent activity found.';
  }

  return events.map(event => {
    switch (event.type) {
      case 'PushEvent':
        return `- Pushed to ${event.repo.name}`;
      case 'IssuesEvent':
        return `- ${event.payload.action.charAt(0).toUpperCase() + event.payload.action.slice(1)} an issue in ${event.repo.name}`;
      case 'WatchEvent':
        return `- Starred ${event.repo.name}`;
      default:
        return `- ${event.type} in ${event.repo.name}`;
    }
  }).join('\n');
}
