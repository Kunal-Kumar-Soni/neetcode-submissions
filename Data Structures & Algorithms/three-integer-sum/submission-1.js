class Solution {
  threeSum(nums) {
    const result = [];
    const sortedNums = [...nums].sort((a, b) => a - b);

    for (let i = 0; i < sortedNums.length; i++) {
      let fixedElement = sortedNums[i];

      if (i > 0 && fixedElement === sortedNums[i - 1]) {
        continue;
      }

      let left = i + 1;
      let right = sortedNums.length - 1;

      while (left < right) {
        const sum = fixedElement + sortedNums[left] + sortedNums[right];

        if (sum === 0) {
          result.push([fixedElement, sortedNums[left], sortedNums[right]]);

          left++;
          right--;

          while (left < right && sortedNums[left] === sortedNums[left - 1]) {
            left++;
          }
          while (left < right && sortedNums[right] === sortedNums[right + 1]) {
            right--;
          }
        } else if (sum > 0) {
          right--;
        } else {
          left++;
        }
      }
    }
    return result;
  }
}