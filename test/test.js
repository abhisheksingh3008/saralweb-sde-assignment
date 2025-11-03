const assert = require('assert');
const { mergeTimeRanges } = require('../index');

// Example 1
assert.deepStrictEqual(
  mergeTimeRanges([
    [0, 10],
    [15, 20],
    [25, 30]
  ], 4),
  [
    [0, 10],
    [15, 20],
    [25, 30]
  ]
);

// // Example 2
assert.deepStrictEqual(
  mergeTimeRanges([
    [0, 10],
    [12, 15],
    [17, 25],
    [27, 35]
  ], 3),
  [
    [0, 35]
  ]
);

console.log('All test cases passed successfully!');
