class Solution {
  trap(height) {
    let result = 0;

    let left = 0;
    let right = height.length - 1;

    let leftMax = height[left];
    let rightMax = height[right];

    while (left < right) {
      if (leftMax < rightMax) {
        left++;
        leftMax = Math.max(leftMax, height[left]);
        result += leftMax - height[left];
      } else {
        right--;
        rightMax = Math.max(height[right], rightMax);
        result += rightMax - height[right];
      }
    }

    return result;
  }
}