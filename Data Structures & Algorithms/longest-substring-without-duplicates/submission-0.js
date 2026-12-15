class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        const set = new Set();
        let left = 0;
        let count = 0;

        for (let right = 0; right < s.length; right++) {
            const currentElement = s[right];
            while (set.has(currentElement)) {
                set.delete(s[left]);
                left++;
            }
            set.add(currentElement);
            count = Math.max(count, set.size);
        }
        return count;
    }
}
