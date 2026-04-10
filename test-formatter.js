import { formatActivity } from './formatter.js';
import assert from 'assert';

const testEvents = [
  {
    type: 'PushEvent',
    repo: { name: 'user/repo' },
    payload: { commits: [{}, {}] }
  },
  {
    type: 'IssuesEvent',
    repo: { name: 'user/repo' },
    payload: { action: 'opened' }
  },
  {
    type: 'WatchEvent',
    repo: { name: 'user/repo' }
  }
];

const results = formatActivity(testEvents).split('\n');

assert.strictEqual(results[0], '\x1b[34m- Pushed to user/repo\x1b[0m');
assert.strictEqual(results[1], '\x1b[32m- Opened an issue in user/repo\x1b[0m');
assert.strictEqual(results[2], '\x1b[33m- Starred user/repo\x1b[0m');

console.log('All tests passed!');
