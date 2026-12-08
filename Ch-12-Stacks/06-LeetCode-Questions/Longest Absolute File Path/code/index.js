/**
 * @param {string} input
 * @return {number}
 */
var lengthLongestPath = function (input) {

    let arr = input.split('\n');

    let stack = [0];
    let count = 0;

    for (let i = 0; i < arr.length; i++) {

        let depth = 0;

        // Count the number of tabs
        while (arr[i][depth] === '\t') {
            depth++;
        }

        // Calculate name length without tabs
        let len = arr[i].length - depth;

        // Remove previous directory paths
        while (stack.length > depth + 1) {
            stack.pop();
        }

        let currentLength = stack[stack.length - 1] + len;

        // Check whether it is a file
        if (arr[i].includes('.')) {
            count = Math.max(count, currentLength);
        } else {
            stack.push(currentLength + 1);
        }
    }

    return count;
};
