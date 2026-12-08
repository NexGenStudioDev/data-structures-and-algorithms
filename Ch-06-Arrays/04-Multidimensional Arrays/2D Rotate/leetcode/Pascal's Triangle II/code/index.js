/**
 * @param {number} rowIndex
 * @return {number[]}
 */
var getRow = function (rowIndex) {

    let result = []

    for (let i = 0; i <= rowIndex; i++) {
        let arr = [];

        let P1 = 0;
        let P2 = 1;

        for (let j = 0; j <= i; j++) {
            if (j == 0 || j == i) {
                arr.push(1)
            } else {


                let prevIndex = result[i - 1]


                arr.push(prevIndex[P1] + prevIndex[P2])


                P1++
                P2++



            }


        }

        result.push(arr)

    }


    return result[rowIndex]


};