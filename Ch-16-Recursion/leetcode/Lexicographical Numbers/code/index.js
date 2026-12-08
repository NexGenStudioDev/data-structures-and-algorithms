/**
 * @param {number} n
 * @return {number[]}
 */

function solve(current, n, ans) {

    // Base case
    if (current > n) return;

    // Store the current number
    ans.push(current);

    // Generate child numbers
    for (let i = 0; i <= 9; i++) {

        let newNum = current * 10 + i;

        // Prune invalid branches
        if (newNum > n) return;

        // Recursively explore the child
        solve(newNum, n, ans);
    }
}

var lexicalOrder = function (n) {

    let ans = [];

    // Start DFS from digits 1 to 9
    for (let Start = 1; Start <= 9; Start++) {

        solve(Start, n, ans);
    }

    return ans;
};