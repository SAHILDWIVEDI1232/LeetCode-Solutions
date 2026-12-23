
/**
 * @param {number[]} nums
 * @return {number}
 */
var findShortestSubArray = function(nums) {
    let map = {};
    let degree = 0;
    let minLength = Infinity;

    for (let i = 0; i < nums.length; i++) {
        let num = nums[i];

        if (!map[num]) {
            map[num] = {
                count: 1,
                first: i,
                last: i
            };
        } else {
            map[num].count++;
            map[num].last = i;
        }

        degree = Math.max(degree, map[num].count);
    }

    for (let num in map) {
        if (map[num].count === degree) {
            let length = map[num].last - map[num].first + 1;
            minLength = Math.min(minLength, length);
        }
    }

    return minLength;
};
