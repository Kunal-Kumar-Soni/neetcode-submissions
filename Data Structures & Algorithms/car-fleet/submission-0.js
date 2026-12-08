class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target, position, speed) {
        const stack = [];
        const pair = [];
        for (let i = 0; i < position.length; i++) {
            const singlePosition = position[i];
            const singleSpeed = speed[i];

            const time = (target - singlePosition) / singleSpeed;
            pair.push([singlePosition, time]);
        }
        pair.sort((a, b) => b[0] - a[0]);

        for (let j = 0; j < pair.length; j++) {
            const currentTime = pair[j][1];
            const previousTime = stack[stack.length - 1];

            if (stack.length === 0 || currentTime > previousTime) {
                stack.push(currentTime);
            }
        }

        return stack.length;
    }
}
