class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let profit = 0;
        let currentProfit;
        let minPrice = prices[0];
        for (let i = 0; i < prices.length; i++) {
            if (minPrice > prices[i]) {
                minPrice = prices[i];
            }

            currentProfit = prices[i] - minPrice;

            if (currentProfit > profit) {
                profit = currentProfit;
            }
        }
        return profit;
    }
}
