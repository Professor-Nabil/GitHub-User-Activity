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

assert.strictEqual(results[0], '- Pushed 2 commit(s) to user/repo');
assert.strictEqual(results[1], '- Opened an issue in user/repo');
assert.strictEqual(results[2], '- Starred user/repo');

console.log('All tests passed!');
