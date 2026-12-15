import { isNumber } from './util/types.js';

import head from '../package.json';

// check if next version string is "greater" than previous
const compareVersions = (previous, next) => {
  // convert strings to arrays of numbers, split by dot
  previous = previous
    .split('.')
    .map((token) => token.trim())
    .filter((token) => token)
    .map((token) => Number(token));
  next = next
    .split('.')
    .map((token) => token.trim())
    .filter((token) => token)
    .map((token) => Number(token));

  // fail if number of tokens not equal
  if (!previous.length || !next.length)
    return false;

  // fail if any of tokens not number
  if (previous.some((token) => !isNumber(token)))
    return false;
  if (next.some((token) => !isNumber(token)))
    return false;

  // compare tokens
  for (let token = 0; token < Math.max(previous.length, next.length); token++) {
    if (next[token] > previous[token])
      return true;
    if (next[token] < previous[token])
      return false;
  }

  // otherwise, fail test
  return false;
};

// Pull request CI supplies the base revision's version from git.
test('version number updated', () => {
  expect(compareVersions(process.env.BASE_VERSION || '0.5.5', head.version)).toBe(true);
});
