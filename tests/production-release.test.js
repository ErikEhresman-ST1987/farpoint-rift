import test from 'node:test';
import assert from 'node:assert/strict';
import { release } from '../src/production/release.js';
test('production release identity is explicit and immutable', () => {
  assert.equal(release.increment, 'P01f-2b');
  assert.match(release.version, /^\d+\.\d+\.\d+$/);
  assert.ok(Object.isFrozen(release));
});
