var reverseStr = function(s, k) {
    let ans = "";

    for (let i = 0; i < s.length; i += 2*k) {
        ans += s.slice(i, i+k).split("").reverse().join("");
        ans += s.slice(i+k, i+2*k);
    }

    return ans;
};