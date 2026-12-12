/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */

var EatingSpeed = function (arr, k) {

    let ans = 0;

    for (let i = 0; i < arr.length; i++) {

        ans += Math.ceil(arr[i] / k);

    }

    return ans;

};


/**
 * @param {number[]} piles
 * @param {number} h
 * @return {number}
 */

var minEatingSpeed = function (piles, h) {

    let max = Math.max(...piles);

    let ans = 0;

    let Left = 1;
    let Right = max;

    while (Left <= Right) {

        let mid = Math.floor((Left + Right) / 2);

        let result = EatingSpeed(piles, mid);

        if (result <= h) {

            ans = mid;
            Right = mid - 1;

        } else {

            Left = mid + 1;

        }
    }

    return ans;

};