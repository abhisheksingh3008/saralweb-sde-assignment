/**
 * Merges discontinuous time ranges within a given threshold.
 *
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */

const mergeTimeRanges = (ranges, threshold) => {
  if (!Array.isArray(ranges)) {
    throw new TypeError('ranges must be an array');
  }
  if (typeof threshold !== 'number' || Number.isNaN(threshold) || threshold < 0) {
    throw new TypeError('threshold must be a non-negative number');
  }

  const valid = ranges
    .filter(r => Array.isArray(r) && r.length === 2 && typeof r[0] === 'number' && typeof r[1] === 'number' && r[0] < r[1])
    .map(r => [r[0], r[1]]);

  if (valid.length === 0) return [];

  valid.sort((a, b) => a[0] - b[0] || a[1] - b[1]);

  const merged = [];
  let [curStart, curEnd] = valid[0];

  for (let i = 1; i < valid.length; i++) {
    const [s, e] = valid[i];
    if (s <= curEnd || (s - curEnd) <= threshold) {
      curEnd = Math.max(curEnd, e);
    } else {
      merged.push([curStart, curEnd]);
      curStart = s;
      curEnd = e;
    }
  }

  merged.push([curStart, curEnd]);
  return merged;
};

module.exports = { mergeTimeRanges };
