# Chapter 2: Two-Dimensional Arrays (2D Arrays)

> DSA foundations | Beginner to interview ready | C++ and JavaScript

This chapter covers 2D array fundamentals. Advanced matrix algorithms are reserved for later chapters.

## 2.1 Introduction

A two-dimensional array organizes values using rows and columns. It can be understood as an array of one-dimensional arrays. Two indices identify a cell: `arr[row][column]`.

```text
          Column 0  Column 1  Column 2
Row 0        10        20        30
Row 1        40        50        60
```

Shape: 2 × 3. Total elements: 6. First cell: `arr[0][0]`. Last cell: `arr[1][2]`.

## 2.2 Why do we need 2D arrays?

Data such as student marks, seating plans, chessboards and images naturally has two dimensions. A flat array can represent this data, but requires explicit index mapping. A 2D array makes the relationships easier to understand.

```javascript
let seats = [[0, 1, 0], [1, 0, 1]];
console.log(seats[1][2]); // 1 (booked)
```

A matrix is a rectangular mathematical arrangement, whereas nested arrays can also be jagged. Not every nested array is a matrix.

## 2.3 Declaration and initialization

### C++ native array

```cpp
int arr[2][3] = {{10, 20, 30}, {40, 50, 60}};
int zeros[2][3] = {};
```

A local native array declared without an initializer generally has uninitialized elements. Native array dimensions are fixed; standard C++ does not support variable-length native arrays.

### C++ vectors

```cpp
#include <vector>
using namespace std;

vector<vector<int>> arr = {{10, 20, 30}, {40, 50, 60}};
int rows = 2, cols = 3;
vector<vector<int>> zeros(rows, vector<int>(cols, 0));
```

Nested vectors are widely used in coding interviews. Each row can be resized independently.

### JavaScript

```javascript
let arr = [[10, 20, 30], [40, 50, 60]];
let zeros = Array.from({ length: 2 }, () => Array(3).fill(0));
```

Avoid `Array(2).fill(Array(3).fill(0))`: both rows would refer to the same inner array.

## 2.4 Indexing, access and update

```text
arr[1][2]
   |  |
   |  +-- column index 2
   +----- row index 1
Result: 60
```

```cpp
cout << arr[1][2]; // 60
arr[1][2] = 99;
```

```javascript
console.log(arr[1][2]); // 60
arr[1][2] = 99;
```

Both operations take O(1) under the standard indexed-access model. Valid indices satisfy `0 <= i < rows` and `0 <= j < cols`.

## 2.5 Finding dimensions

```cpp
// Native array, in scope where it is an actual array
int rows = sizeof(arr) / sizeof(arr[0]);
int cols = sizeof(arr[0]) / sizeof(arr[0][0]);
```

```cpp
// Nested vector
int rows = arr.size();
int cols = rows == 0 ? 0 : arr[0].size();
```

```javascript
let rows = arr.length;
let cols = rows === 0 ? 0 : arr[0].length;
```

For jagged arrays, use the length of each individual row. The native sizeof technique does not work on an array parameter that has decayed to a pointer.

## 2.6 Memory representation

Native C++ arrays are contiguous and row-major. Assume a 4-byte integer and base address 1000.

```text
Logical:             Row-major memory:
10 20 30             10   20   30   40   50   60
40 50 60             1000 1004 1008 1012 1016 1020
```

Row-major address = `base + (i * cols + j) * elementSize`.

Example: address of `arr[1][2]` = `1000 + (1 * 3 + 2) * 4 = 1020`.

Column-major is an alternative layout used in environments such as Fortran and MATLAB:

```text
Values:    10   40   20   50   30   60
Addresses: 1000 1004 1008 1012 1016 1020
```

Column-major address = `base + (j * rows + i) * elementSize`.

JavaScript nested arrays store references to inner arrays; contiguous storage is not guaranteed. C++ nested vectors likewise do not guarantee contiguous storage across rows, although each individual vector is contiguous.

## 2.7 Input and output

### C++ complete program

```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int rows, cols;
    cin >> rows >> cols;
    if (rows <= 0 || cols <= 0) return 0;
    vector<vector<int>> arr(rows, vector<int>(cols));
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            cin >> arr[i][j];
        }
    }
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            cout << arr[i][j] << " ";
        }
        cout << '\n';
    }
}
```

### JavaScript (Node.js)

```javascript
const fs = require('node:fs');
const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const [rows, cols] = input;
let k = 2;
const arr = Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => input[k++])
);
for (const row of arr) console.log(row.join(' '));
```

Sample input (valid positive dimensions and all values assumed):

```text
2 3
10 20 30
40 50 60
```

## 2.8 Traversal

Traversal means visiting each element. An outer loop chooses one dimension, and an inner loop chooses the other.

### Row-wise

```cpp
for (int i = 0; i < rows; i++) {
    for (int j = 0; j < cols; j++) {
        cout << arr[i][j] << " ";
    }
}
```

```javascript
for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
        console.log(arr[i][j]);
    }
}
```

Output: `10 20 30 40 50 60`.

| Step | i | j | Value |
|---|---:|---:|---:|
| 1 | 0 | 0 | 10 |
| 2 | 0 | 1 | 20 |
| 3 | 0 | 2 | 30 |
| 4 | 1 | 0 | 40 |
| 5 | 1 | 1 | 50 |
| 6 | 1 | 2 | 60 |

After each row, the inner loop starts again at zero.

### Column-wise

```cpp
for (int j = 0; j < cols; j++) {
    for (int i = 0; i < rows; i++) {
        cout << arr[i][j] << " ";
    }
}
```

```javascript
for (let j = 0; j < cols; j++) {
    for (let i = 0; i < rows; i++) {
        console.log(arr[i][j]);
    }
}
```

Output: `10 40 20 50 30 60`. Both traversals take O(rows × cols) time and O(1) auxiliary space when printing.

## 2.9 Insertion and deletion

Native arrays cannot be resized. These examples use dynamic nested arrays and vectors. Each snippet starts from the original 2 × 3 matrix, independently; valid indices are assumed.

| Operation | C++ nested vector | JavaScript |
|---|---|---|
| Append row | `arr.push_back({70,80,90});` | `arr.push([70,80,90]);` |
| Insert row at index 1 | `arr.insert(arr.begin()+1, {70,80,90});` | `arr.splice(1,0,[70,80,90]);` |
| Delete last row | `arr.pop_back();` | `arr.pop();` |
| Delete row at index 1 | `arr.erase(arr.begin()+1);` | `arr.splice(1,1);` |

Append a column:

```cpp
for (int i = 0; i < rows; i++) arr[i].push_back(100);
```

```javascript
for (let i = 0; i < rows; i++) arr[i].push(100);
```

Delete column at index 1:

```cpp
for (int i = 0; i < rows; i++) arr[i].erase(arr[i].begin()+1);
```

```javascript
for (let i = 0; i < rows; i++) arr[i].splice(1,1);
```

Recompute dimensions after resizing. Preserve equal row lengths when working with matrices.

## 2.10 Linear search

Find a target in an unsorted matrix by checking each cell.

```cpp
bool search(const vector<vector<int>>& arr, int target) {
    for (int i = 0; i < arr.size(); i++) {
        for (int j = 0; j < arr[i].size(); j++) {
            if (arr[i][j] == target) return true;
        }
    }
    return false;
}
```

```javascript
function search(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr[i].length; j++) {
            if (arr[i][j] === target) return true;
        }
    }
    return false;
}
```

Target 50: compare 10, 20, 30, 40, 50. Return true. Best case O(1), worst case O(rows × cols), auxiliary space O(1).

## 2.11 Basic calculations

### Sum of all elements

```cpp
long long sum = 0;
for (int i = 0; i < rows; i++)
    for (int j = 0; j < cols; j++) sum += arr[i][j];
```

```javascript
let sum = 0;
for (let i = 0; i < rows; i++)
    for (let j = 0; j < cols; j++) sum += arr[i][j];
```

Result: 210.

### Row sums

```cpp
for (int i = 0; i < rows; i++) {
    long long sum = 0;
    for (int j = 0; j < cols; j++) sum += arr[i][j];
    cout << sum << '\n';
}
```

```javascript
for (let i = 0; i < rows; i++) {
    let sum = 0;
    for (let j = 0; j < cols; j++) sum += arr[i][j];
    console.log(sum);
}
```

Row sums: 60, 150. Reset the sum for each row.

### Column sums

```cpp
for (int j = 0; j < cols; j++) {
    long long sum = 0;
    for (int i = 0; i < rows; i++) sum += arr[i][j];
    cout << sum << '\n';
}
```

```javascript
for (let j = 0; j < cols; j++) {
    let sum = 0;
    for (let i = 0; i < rows; i++) sum += arr[i][j];
    console.log(sum);
}
```

Column sums: 50, 70, 90.

### Minimum and maximum (nonempty matrix)

```cpp
int smallest = arr[0][0], largest = arr[0][0];
for (int i = 0; i < rows; i++) {
    for (int j = 0; j < cols; j++) {
        if (arr[i][j] < smallest) smallest = arr[i][j];
        if (arr[i][j] > largest) largest = arr[i][j];
    }
}
```

```javascript
let smallest = arr[0][0], largest = arr[0][0];
for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
        smallest = Math.min(smallest, arr[i][j]);
        largest = Math.max(largest, arr[i][j]);
    }
}
```

Initialize with an actual value rather than zero, which fails for all-negative or all-positive data depending on the operation.

## 2.12 Complexity cheat sheet

| Operation | Time | Auxiliary space |
|---|---|---|
| Access/update | O(1) | O(1) |
| Traverse one row | O(cols) | O(1) |
| Traverse one column | O(rows) | O(1) |
| Full traversal | O(rows × cols) | O(1) |
| Linear search (worst) | O(rows × cols) | O(1) |
| Sum/min/max | O(rows × cols) | O(1) |
| Append new column (amortized) | O(rows) | Representation-dependent |
| Delete middle column (worst) | O(rows × cols) | Representation-dependent |

Storage for a dense rectangular matrix: O(rows × cols). A square matrix has rows = cols = n, giving O(n²).

## 2.13 Common mistakes

- Confusing row count and column count.
- Using `<=` instead of `<` in index loops.
- Assuming all matrices are square.
- Accessing the first row of an empty matrix.
- Forgetting to reset sums inside the outer loop.
- Sharing inner array references in JavaScript.
- Using stale dimensions after insertion/deletion.
- Treating native C++ arrays as resizable.

## 2.14 Interview and exam questions

1. What is a 2D array? An array organized into rows and columns, accessed using two indices.
2. What is the total size of a 3 × 5 array? 15 elements.
3. What is its last valid index? `[2][4]`.
4. How are native C++ 2D arrays stored? Contiguously in row-major order.
5. How do you calculate a row-major address? `base + (i * cols + j) * elementSize`.
6. How do JavaScript 2D arrays differ? They are nested arrays with no guaranteed contiguous physical layout.
7. What is traversal complexity? O(rows × cols), not always O(n²).
8. Why is native array access constant time? An address can be calculated directly from indices and element size.
9. How do you traverse column-wise? Put the column loop outside the row loop.
10. Can a 2D array be jagged? Nested vectors and JS arrays can; native C++ multidimensional arrays are rectangular.

## 2.15 Practice exercises

- [ ] Print a matrix row-wise and column-wise.
- [ ] Search for an element and return its indices.
- [ ] Calculate sum, minimum, maximum, row sums and column sums.
- [ ] Find the row with the largest sum.
- [ ] Count even, odd, positive, negative and zero elements.
- [ ] Test single-cell, single-row, single-column and rectangular matrices.
- [ ] [1672. Richest Customer Wealth](https://leetcode.com/problems/richest-customer-wealth/)

## Chapter summary

`arr[i][j]`: i is row, j is column. A rectangular array stores rows × cols elements. Row-wise traversal fixes the row in the outer loop; column-wise traversal fixes the column. Native C++ arrays are contiguous and fixed-size. Nested vectors and JavaScript arrays allow dynamic rows. Master indexing and nested loops before advanced matrix algorithms.

**Next chapter:** Matrix Traversal Patterns and Algorithms.

Implementation note: Most snippets are independent examples assuming valid rectangular matrices and existing variables; C++ snippets use standard headers and namespace declarations as needed. Examples are not execution-tested.
