class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s, k) {
        const map = new Map();
        let maxFrequency = 0;
        let maxLength = 0;
        let left = 0;

        for (let right = 0; right < s.length; right++) {
            const rightEl = s[right];
            map.set(rightEl, (map.get(rightEl) || 0) + 1);
            maxFrequency = Math.max(maxFrequency, map.get(rightEl));
            let length = right - left + 1;

            while (length - maxFrequency > k) {
                const leftEl = s[left];
                map.set(leftEl, map.get(leftEl) - 1);
                left++;
                length--;
            }
            maxLength = Math.max(maxLength, length);
        }
        return maxLength;
    }
}
