class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let result = 0;
        let left = 0;
        let right = heights.length - 1;

        while (left < right) {
            let width = right - left;
            let minimumValue = Math.min(heights[left], heights[right]);

            let currentArea = minimumValue * width;
            result = Math.max(result, currentArea);

            if (heights[left] < heights[right]) {
                left++;
            } else {
                right--;
            }
        }
        return result;
    }
}
