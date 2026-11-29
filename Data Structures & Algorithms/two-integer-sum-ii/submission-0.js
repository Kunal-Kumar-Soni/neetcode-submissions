class Solution {
  twoSum(numbers, target) {
    let result = [];
    let left = 0;
    let right = numbers.length - 1;

    while (left < right) {
      if (numbers[left] + numbers[right] === target) {
        result.push(left + 1, right + 1);
        return result;
      } else if (target > numbers[left] + numbers[right]) {
        left++;
      } else {
        right--;
      }
    }
  }
}