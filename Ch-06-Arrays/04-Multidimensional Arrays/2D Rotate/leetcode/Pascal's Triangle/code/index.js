/**
 * @param {number} numRows
 * @return {number[][]}
 */
var generate = function (numRows) {


    let result = [];


    for (let i = 0; i < numRows; i++) {
        let row = [];
        let P1 = 0;
        let P2 = 1;

        for (let j = 0; j <= i; j++) {
            if (j === 0 || j === i) {
                row.push(1);
            } else {
                let prevRow = result[i - 1];

                row.push(prevRow[P1] + prevRow[P2]);

                P1++;
                P2++;
            }
        }

        result.push(row);
    }


    return result


};