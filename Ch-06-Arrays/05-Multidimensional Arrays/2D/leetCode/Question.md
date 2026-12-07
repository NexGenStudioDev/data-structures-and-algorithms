
# 54. Spiral Matrix

![Difficulty](https://img.shields.io/badge/Difficulty-Medium-orange)
![Topic](https://img.shields.io/badge/Topic-Array-blue)
![Topic](https://img.shields.io/badge/Topic-Matrix-purple)
![Topic](https://img.shields.io/badge/Topic-Simulation-green)

## 🔗 Problem Link

[54. Spiral Matrix — LeetCode](https://leetcode.com/problems/spiral-matrix/)

---

## 📌 Problem Statement

Given an `m × n` two-dimensional integer array `matrix`, return all the elements of the matrix in **clockwise spiral order**.

Here:

- `m` represents the total number of rows.
- `n` represents the total number of columns.
- `matrix[i][j]` represents the element at row `i` and column `j`.

The traversal must begin from the **top-left corner** of the matrix and continue in a clockwise direction towards the center.

The spiral traversal follows four directions:

1. **Left → Right:** Visit the elements of the top row.
2. **Top → Bottom:** Visit the remaining elements of the rightmost column.
3. **Right → Left:** Visit the remaining elements of the bottom row.
4. **Bottom → Top:** Visit the remaining elements of the leftmost column.

After completing the outer layer of the matrix, continue traversing the remaining inner layers in the same clockwise pattern until all elements have been visited.

Every matrix position must be visited exactly once.

---

## 🧠 Understanding the Problem

Consider the following matrix:


![Screenshot_20261204_094925.png](./Images/cae930ca-4cad-4aa1-a230-f8f36a07e4c1.png)




A normal row-wise traversal would produce:

```text
[1, 2, 3, 4, 5, 6, 7, 8, 9]
```

However, the problem requires a clockwise spiral traversal.

```text
       START
         ↓
         1 ───→ 2 ───→ 3
                       │
                       ↓
         4 ───→ 5      6
         ↑             │
         │             ↓
         7 ←─── 8 ←─── 9
```

![Screenshot_20261204_094925.png](./Images/spiral1.jpg)


Therefore, the expected output is:

```text
[1, 2, 3, 6, 9, 8, 7, 4, 5]
```

The traversal order depends on the position of the elements, not their numerical values.

---

## 📥 Input

A two-dimensional integer array `matrix` consisting of `m` rows and `n` columns.

For example:

```javascript
matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];
```

![Screenshot_20261204_094925.png](./Images/cae930ca-4cad-4aa1-a230-f8f36a07e4c1.png)


## 📤 Output

Return a one-dimensional array containing all the elements of the given matrix in clockwise spiral order.

```javascript
[1, 2, 3, 6, 9, 8, 7, 4, 5]
```

The length of the resulting array must be exactly `m × n`.

---

# Examples

## Example 1: Square Matrix

![Spiral Matrix Example 1](https://assets.leetcode.com/uploads/2020/11/13/spiral1.jpg)

### Input

```javascript
matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];
```

### Output

```javascript
[1, 2, 3, 6, 9, 8, 7, 4, 5]
```

### Explanation

The given matrix contains:

- Number of rows = 3
- Number of columns = 3
- Total elements = 9

The traversal starts from the top-left element and proceeds clockwise.



### Final Output

```javascript
[1, 2, 3, 6, 9, 8, 7, 4, 5]
```

---

## Example 2: Rectangular Matrix

![Spiral Matrix Example 2](https://assets.leetcode.com/uploads/2020/11/13/spiral.jpg)

### Input

```javascript
matrix = [
    [1,  2,  3,  4],
    [5,  6,  7,  8],
    [9, 10, 11, 12]
];
```

### Output

```javascript
[1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]
```

### Explanation

The given matrix contains:

- Number of rows = 3
- Number of columns = 4
- Total elements = 12

Unlike the previous example, this matrix is rectangular because the number of rows and columns is different.



### Final Output

```javascript
[1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]
```

---

# 🧪 Additional Test Cases

## Example 3: Single Element Matrix

### Input

```javascript
matrix = [[1]];
```

### Output

```javascript
[1]
```

### Explanation

The matrix contains only one element, so the spiral traversal consists of that element.

---

## Example 4: Single Row Matrix

### Input

```javascript
matrix = [[1, 2, 3, 4, 5]];
```



### Visualization

```text
┌───┬───┬───┬───┬───┐
│ 1 → 2 → 3 → 4 → 5 │
└───┴───┴───┴───┴───┘
```



### Output

```javascript
[1, 2, 3, 4, 5]
```

### Explanation

Since the matrix contains only one row, all elements are visited from left to right.

There are no additional rows or inner layers to traverse.

---

## Example 5: Single Column Matrix

### Input

```javascript
matrix = [
    [1],
    [2],
    [3],
    [4]
];
```

### Visualization

```text
┌───┐
│ 1 │
├─↓─┤
│ 2 │
├─↓─┤
│ 3 │
├─↓─┤
│ 4 │
└───┘
```

### Output

```javascript
[1, 2, 3, 4]
```

### Explanation

Since the matrix contains only one column, the elements are visited from top to bottom.

---

## Example 6: Even-Sized Square Matrix

### Input

```javascript
matrix = [
    [1,  2,  3,  4],
    [5,  6,  7,  8],
    [9, 10, 11, 12],
    [13,14, 15, 16]
];
```

### Visualization

```text
Outer Layer:

   1 →  2 →  3 →  4
                  ↓
   5    6    7    8
   ↑              ↓
   9   10   11   12
   ↑              ↓
  13 ← 14 ← 15 ← 16

Inner Layer:

   6 →  7
        ↓
  10 ← 11
```

### Output

```javascript
[1, 2, 3, 4, 8, 12, 16, 15,
 14, 13, 9, 5, 6, 7, 11, 10]
```

### Explanation

The matrix contains two spiral layers.

The outer layer is visited first, followed by the inner `2 × 2` matrix.

---

## Example 7: Matrix with More Rows Than Columns

### Input

```javascript
matrix = [
    [1, 2],
    [3, 4],
    [5, 6],
    [7, 8]
];
```

### Visualization

```text
  1 → 2
      ↓
  3   4
  ↑   ↓
  5   6
  ↑   ↓
  7 ← 8
```

### Output

```javascript
[1, 2, 4, 6, 8, 7, 5, 3]
```

### Explanation

The number of rows is greater than the number of columns, but the spiral traversal pattern remains unchanged.

---

## Example 8: Matrix with Negative Numbers

### Input

```javascript
matrix = [
    [-1, -2, -3],
    [-4, -5, -6],
    [-7, -8, -9]
];
```

### Output

```javascript
[-1, -2, -3, -6, -9, -8, -7, -4, -5]
```

### Explanation

Negative numbers do not affect the traversal order.

The position of each element determines when it is visited.

---

## Example 9: Matrix with Duplicate Values

### Input

```javascript
matrix = [
    [1, 2, 1],
    [2, 1, 2],
    [1, 2, 1]
];
```

### Output

```javascript
[1, 2, 1, 2, 1, 2, 1, 2, 1]
```

### Explanation

Duplicate values are allowed in the matrix.

Every position must be visited exactly once, even if multiple positions contain the same numerical value.

The problem does not require removing duplicate values.

---

## Example 10: Matrix Containing Zero

### Input

```javascript
matrix = [
    [0, 1, 2],
    [3, 0, 4],
    [5, 6, 0]
];
```

### Output

```javascript
[0, 1, 2, 4, 0, 6, 5, 3, 0]
```

### Explanation

Zero is a valid matrix element and must be included in the resulting array according to its spiral position.

---

# 📋 Constraints

```text
m == matrix.length

n == matrix[i].length

1 <= m, n <= 10

-100 <= matrix[i][j] <= 100
```

## Understanding the Constraints

| Constraint | Description |
|------------|-------------|
| `m == matrix.length` | The matrix contains exactly `m` rows. |
| `n == matrix[i].length` | Every row contains exactly `n` columns. |
| `1 <= m, n <= 10` | The matrix contains at least one row and one column. |
| `-100 <= matrix[i][j] <= 100` | Matrix elements may be positive, negative, or zero. |


# 🚀 Your Task

Implement the `spiralOrder()` function that accepts an `m × n` integer matrix and returns all its elements in clockwise spiral order.

Your solution must correctly handle square matrices, rectangular matrices, single-row matrices, single-column matrices, duplicate values, negative numbers, and zeros.

Make sure every matrix element is included exactly once in the resulting array.

**Happy Coding! 🚀**
