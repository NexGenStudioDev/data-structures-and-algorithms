/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumAverageDifference = function (nums) {

    let Totalsum = 0
    let len = nums.length
    let min = Infinity

    // Calculate the total sum
    for (let j = 0; j < len; j++) {
        Totalsum += nums[j]
    }

    let LeftSum = 0
    let idx = 0

    for (let i = 0; i < len; i++) {

        // Remove current element from right sum
        Totalsum -= nums[i]

        // Add current element to left sum
        LeftSum += nums[i]

        // Calculate left average
        let LeftAvg = Math.floor(LeftSum / (i + 1))

        // Handle empty right part
        let RightAvg = 0

        if (len - i - 1 !== 0) {
            RightAvg = Math.floor(Totalsum / (len - i - 1))
        }

        // Calculate absolute difference
        let Difference = Math.abs(LeftAvg - RightAvg)

        // Update minimum difference and index
        if (Difference < min) {
            min = Difference
            idx = i
        }
    }

    return idx
};