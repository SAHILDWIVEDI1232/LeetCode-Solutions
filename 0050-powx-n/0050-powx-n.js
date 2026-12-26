/**
 * @param {number} x
 * @param {number} n
 * @return {number}
 */
var myPow = function(x, n) {
    if (n < 0) {
        return 1 / Math.pow(x, -n);
    }

    return Math.pow(x, n);
};