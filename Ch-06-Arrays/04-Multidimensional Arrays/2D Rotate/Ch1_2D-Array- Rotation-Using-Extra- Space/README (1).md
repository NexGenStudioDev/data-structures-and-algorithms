# Chapter 01: 2D Array Rotation Using Extra Space

**Zero to Monster | Data Structures & Algorithms | C++17 & JavaScript | Final Visual Edition**

> Learn from zero. Understand the logic, draw the movement, write the code, and solve problems on your own.

These notes are written for beginners, college students and anyone preparing for coding interviews. You only need to know basic arrays and loops. If you are learning matrix rotation for the first time, read Parts A and B first. The advanced topics in Part C can wait until you are comfortable with the basics.

## Start Here — Your Learning Path

Imagine you have never solved a matrix rotation problem. That is perfectly fine. You do not need to know recursion, four pointers, or advanced mathematics for this chapter. You only need to know how to access an array element and how a `for` loop works.

| Stage | What to focus on | You are ready to move on when... |
|---|---|---|
| Foundation | Rows, columns, indices and extra space | You can explain why a direct assignment can destroy a value. |
| Core | 90° clockwise, 90° anticlockwise and 180° | You can draw the output without code. |
| Application | Rectangular matrices, negative angles and K turns | You can choose the correct formula and output size. |
| Problem solving | Push/pull, related patterns and correctness | You can derive the formula yourself. |
| Practice | Exam answers, interview questions and coding challenges | You can write, test and explain a solution without the notes. |

> **How to study:** First look at the diagram. Then predict where one number moves. Next calculate its new index. Finally write the code and dry-run it. Do not try to memorize all the formulas on the first reading.

### Quick idea in one example

```text
Original          Rotate right by 90°
┌───┬───┐         ┌───┬───┐
│ 1 │ 2 │         │ 3 │ 1 │
├───┼───┤   ───►  ├───┼───┤
│ 3 │ 4 │         │ 4 │ 2 │
└───┴───┘         └───┴───┘
```

We are not adding, deleting, or sorting anything. We are simply placing each value in a new cell.

**Scope:** This chapter covers whole-matrix rotations in multiples of 90° using extra space. Block and border rotations are optional extensions. In-place rotation is intentionally reserved for Chapter 02.

## Table of Contents

| Part | What you will learn |
|---|---|
| A — Build the foundation | [1. What is rotation?](#1-what-is-2d-array-rotation) · [2. Why extra space?](#2-why-do-we-use-extra-space) · [3. Basics](#3-three-things-you-must-know) · [4. Matrix size](#4-how-to-create-the-result-matrix) |
| B — Master the main algorithms | [5. 90° clockwise](#5-90-clockwise-rotation) · [6. 90° anticlockwise](#6-90-anticlockwise-rotation) · [7. 180°](#7-180-rotation) · [8. Other angles and K rotations](#8-270-360-and-multiple-rotations) · [9. Rectangular matrices](#9-rectangular-matrices) · [10. Derive any formula](#10-how-to-find-the-formula-without-memorizing) |
| C — Level up | [11. Push and pull](#11-two-ways-to-write-the-same-algorithm) · [12. Why it works](#12-why-does-the-algorithm-work) · [13. Universal function](#13-one-function-for-all-standard-rotations) · [14. Dry-run tool](#14-practise-with-a-dry-run-tool) · [15. Recognize patterns](#15-recognize-the-problem-pattern) · [16. Block and border rotation](#16-bonus-rotate-a-block-or-border) · [17. Real-world uses](#17-real-world-examples) |
| D — Get exam and interview ready | [18. Complexity](#18-time-and-space-complexity) · [19. Mistakes](#19-common-mistakes-and-how-to-fix-them) · [20. Edge cases](#20-edge-cases-and-testing) · [21. Interview and exam](#21-how-to-explain-the-solution) · [22. FAQs](#22-important-interview-questions) |
| E — Test yourself | [23. Practice roadmap](#23-practice-roadmap) · [24. Predict outputs](#24-predict-the-output) · [25. Debugging](#25-find-and-fix-the-bug) · [26. Mastery test](#26-chapter-mastery-test) · [27. Cheat sheet](#27-final-cheat-sheet) · [28. Summary](#28-final-summary) |

---

# Part A — Build the Foundation

## 1. What is 2D Array Rotation?

A **2D array (matrix)** is a collection of elements arranged in rows and columns, like a table.

Imagine writing numbers on a piece of paper and turning the paper to the right. The numbers do not change, but they appear in different positions. That is exactly what we do in matrix rotation.

![Paper](./Images/Paper.png)

Look at the number `1`. It was at the top-left corner. After rotation, it is at the top-right corner. All nine numbers are still present.

Here is the rotation image, followed by a text diagram you can read even if the image does not load:

![90 Deg](./Images/90Deg.png)

```text
Original (0°)            After 90° clockwise
       0   1   2                0   1   2 
     ┌───┬───┬───┐            ┌───┬───┬───┐
  0  │ 1 │ 2 │ 3 │         0  │ 7 │ 4 │ 1 │
     ├───┼───┼───┤            ├───┼───┼───┤
  1  │ 4 │ 5 │ 6 │  ──►    1  │ 8 │ 5 │ 2 │
     ├───┼───┼───┤            ├───┼───┼───┤
  2  │ 7 │ 8 │ 9 │         2  │ 9 │ 6 │ 3 │
     └───┴───┴───┘            └───┴───┴───┘
```

A matrix rotation is like turning the complete board, not moving each row independently. The relative arrangement rotates along with the board.

<details>
<summary>Quick question: Which value is at the top-left after this rotation?</summary>

`7`. It was at the bottom-left before the clockwise turn.

</details>

**What changes?** The position of each element and sometimes the number of rows and columns.

**What stays the same?** The values and total number of elements.

We only need to answer one question:

> Where should the current element go after rotation?

Once we know its new row and column, the rest is just a loop.

### 1.1 Clockwise vs anticlockwise — think of a clock

Imagine a clock with its hand pointing up at 12. After a right turn of 90°, it points to 3. After a left turn of 90°, it points to 9.

```text
                 12
                  ↑
          9  ←    ●    →  3
                  ↓
                  6

     Left turn: 12 → 9     Right turn: 12 → 3
```

In programming questions, clockwise (CW) means a right turn, and anticlockwise (ACW or CCW) means a left turn. In these notes we treat positive angles as clockwise; check the convention in each problem.

| Term | Simple meaning |
|---|---|
| 90° | One quarter turn |
| 180° | Two quarter turns (upside down) |
| 270° | Three quarter turns |
| 360° | One complete turn |

Rotation is different from sorting: even if the values are not in increasing order, they still move according to their positions.

## 2. Why Do We Use Extra Space?

### 2.1 The problem: we may lose the original value

Suppose we want to rotate the following matrix 90° clockwise:

![90 Deg](./Images/90Deg.png)

The value `1` must move from `[0][0]` to `[0][2]`. A beginner might try:

```cpp
matrix[0][2] = matrix[0][0];
```

What happens?

We replaced `3` with `1`. But we have not yet moved the original `3` to its new position. Now, if we read `matrix[0][2]`, we get `1` instead of `3`.

This is called **overwriting**: replacing a value before we have finished using it.

**Visualize the mistake:** follow the highlighted positions (the brackets mark the cells involved).

![Extra Space](./Images/Extra-Space.png)

The cell `[0][2]` originally contained `3`. It now contains `1`. The original value has not been saved anywhere, so later reads from that cell cannot recover it.


Let's see why the next assignment can also become wrong:

```cpp
// Move 1 into the top-right corner.
matrix[0][2] = matrix[0][0];

// Now try moving the original 3 into the bottom-right corner.
matrix[2][2] = matrix[0][2];
```

```text
Original       After first write      After second write
1  2  3        1  2  1                1  2  1
4  5  6   →    4  5  6          →     4  5  6
7  8  9        7  8  9                7  8  1
```

The second assignment stores `1` instead of `3`. Now the original `9` has also been overwritten. Even though our intended destination positions are correct, the **source data** is no longer correct.

> The problem is not that rotation always destroys data. The problem is that a direct write can replace a value we still need to read.

### 2.2 The solution: create another matrix

Instead of writing into the original matrix, we create a new 2D array called `result`. We keep reading from the original matrix and storing its elements at their new positions in `result`.

```cpp
result[0][2] = matrix[0][0];
```

**Visualize the safe method:** the left matrix never changes. Only the right matrix is filled.


![another matrix](./Images/another-matrix.png)


The original `3` is still available at `[0][2]`. This is why a separate matrix makes the direct-assignment approach easy to implement.

```text
Original (read only)           Result (write only)
1  2  3                         .  .  1
4  5  6           ───►          .  .  .
7  8  9                         .  .  .

Next, move the original 3 safely:
result[2][2] = matrix[0][2];

Original                       Result
1  2  3                         .  .  1
4  5  6           ───►          .  .  .
7  8  9                         .  .  3
```

Both matrices contain the same total number of cells, but for a rectangular matrix the shape of the result may be different. A `2 × 3` input becomes a `3 × 2` output after a quarter turn. Extra space means extra storage, not necessarily identical row and column counts.

Here, `.` means a cell we have not filled yet. Our actual code will initialize result cells to `0`. A real zero in the input is still an ordinary value.

| Original matrix | Result matrix |
|---|---|
| Read the original values | Store the rotated values |
| Do not change it | Fill it one cell at a time |

This is called **out-of-place rotation**, or **rotation using extra space**.

> **Remember:** Extra space prevents data loss during direct assignment. It is not the only way to rotate a matrix. We can rotate square matrices without a second matrix using safe swaps. We will learn that in Chapter 02.

### 2.3 How much extra space are we actually using?

Imagine the original matrix has 6 values. We make room for 6 more values. The original is our source; the new matrix is our destination.

```text
Original (2 × 3)       Result (3 × 2)
┌───┬───┬───┐          ┌───┬───┐
│ 1 │ 2 │ 3 │          │ . │ . │
├───┼───┼───┤          ├───┼───┤
│ 4 │ 5 │ 6 │          │ . │ . │
└───┴───┴───┘          ├───┼───┤
                       │ . │ . │
  6 source cells       └───┴───┘
                         6 new cells
```

The additional storage is `n × m` cells. We do not need another matrix for every element — only one result matrix for the entire rotation.

**Do not confuse copying with creating a new reference.** In JavaScript, `const result = matrix` points to the same array, so it does not protect the source. `const result = [...matrix]` creates a new outer array but still shares the inner rows. A new matrix with independent rows is needed here.

## 3. Three Things You Must Know

### 3.1 Row and column indices

Every element has an address: `matrix[i][j]`.

![Row and column indices](./Images/Row-and-column-indexing.png)

| Symbol | Meaning | In this example |
|---|---|---|
| `n` | Number of rows | 3 |
| `m` | Number of columns | 3 |
| `i` | Current row index | 0, 1, 2 |
| `j` | Current column index | 0, 1, 2 |
| `n - 1` | Last row index | 2 |
| `m - 1` | Last column index | 2 |

For example, `matrix[1][2]` contains `6`.

```text
                    Column index (j)
                  0        1        2
              ┌────────┬────────┬────────┐
Row index 0   │1 [0,0] │2 [0,1] │3 [0,2] │
              ├────────┼────────┼────────┤
          1   │4 [1,0] │5 [1,1] │6 [1,2] │
              ├────────┼────────┼────────┤
          2   │7 [2,0] │8 [2,1] │9 [2,2] │
              └────────┴────────┴────────┘
```

To read the dimensions in your program:

```cpp
int n = matrix.size();     // How many rows?
int m = matrix[0].size();  // How many columns in each row?
```

```javascript
const n = matrix.length;     // How many rows?
const m = matrix[0].length;  // How many columns in each row?
```

Check for empty input before accessing `matrix[0]`. In this chapter, all rows have equal length.

<details>
<summary>Try it: What is the index of 8? What is the value at matrix[0][1]?</summary>

`8` is at `[2][1]`. The value at `matrix[0][1]` is `2`.

</details>

**Rows first, columns second.** Never confuse `n` with `m`.

### 3.2 Visiting every element (traversal)

We need to visit each element once. Two nested loops are enough.

```cpp
// C++
for (int i = 0; i < n; i++) {
    for (int j = 0; j < m; j++) {
        // Access matrix[i][j]
    }
}
```

```javascript
// JavaScript
for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
        // Access matrix[i][j]
    }
}
```

```text
1 → 2 → 3
        ↓ next row
4 → 5 → 6
        ↓ next row
7 → 8 → 9
```

The outer loop chooses the row. The inner loop visits every column in that row. When the outer loop moves to the next row, `j` starts again from `0`.

This loop is the same for every standard rotation in this chapter. Only the place where we store the value changes.

For a `2 × 3` matrix, here is exactly how the loop variables change:

| Iteration | `i` | `j` | Value in `[[1,2,3],[4,5,6]]` |
|---:|---:|---:|---:|
| 1 | 0 | 0 | 1 |
| 2 | 0 | 1 | 2 |
| 3 | 0 | 2 | 3 |
| 4 | 1 | 0 | 4 |
| 5 | 1 | 1 | 5 |
| 6 | 1 | 2 | 6 |

Notice that we do **not** need to rotate the order of the loops. We can always read the input from left to right, row by row. The destination formula takes care of the rotation.

### 3.3 Reverse indexing (the secret behind rotation)

Suppose an array has five elements. What happens to the indices when we reverse it?

![Row and column indices](./Images/Reverse-indexing.png)

The new index is:

```text
newIndex = length - 1 - oldIndex
```

| Old index | Calculation | New index |
|---:|---|---:|
| 0 | 5 - 1 - 0 | 4 |
| 1 | 5 - 1 - 1 | 3 |
| 2 | 5 - 1 - 2 | 2 |
| 3 | 5 - 1 - 3 | 1 |
| 4 | 5 - 1 - 4 | 0 |

Why `-1`? Because indexing begins at zero. For five elements, the last index is `4`, not `5`.

For a matrix, the same idea gives us:

```text
Reverse a row index:      n - 1 - i
Reverse a column index:   m - 1 - j
Swap row and column:      (i, j) becomes (j, i)
```

These three small ideas are enough to derive all standard rotation formulas.

Here is a visual shortcut for reverse indexing:

```text
Old index:       0   1   2   3   4
                 │   │   │   │   │
Reversed index:  4   3   2   1   0
```

For a rectangular matrix with `n = 2` and `m = 4`, reversing row index `0` gives `2 - 1 - 0 = 1`. Reversing column index `0` gives `4 - 1 - 0 = 3`. They use different lengths.

<details>
<summary>Quick check: An array has length 6. Where does index 2 go after reversal?</summary>

`6 - 1 - 2 = 3`. It moves to index `3`.

</details>

## 4. How to Create the Result Matrix

Before writing the logic, find out how many rows and columns the answer needs.

A **square matrix** has the same number of rows and columns, like `3 × 3`. A **rectangular matrix** can have different counts, like `2 × 3`.

```text
Square (3 × 3)       Rectangular (2 × 3)

1  2  3              1  2  3
4  5  6              4  5  6
7  8  9
```

Now turn the rectangular matrix to the right:

```text
Original (2 × 3)       90° clockwise (3 × 2)

1  2  3                 4  1
4  5  6       ───►      5  2
                         6  3
```

Notice: three columns become three rows, and two rows become two columns. The total number of cells is still six.

**See the dimensions with indices:**

![Row and column indices](./Images/Rotation-of-Rectangular-Matrices.png)


The largest result row index is `2`, and the largest result column index is `1`. Allocate the result before writing to it.


| Rotation | Input size | Result size |
|---|---|---|
| 90° clockwise or anticlockwise | n × m | m × n |
| 180° | n × m | n × m |
| 270° clockwise or anticlockwise | n × m | m × n |
| 0° or 360° | n × m | n × m |

### Visual guide to the four orientations

![Row and column indices](./Images/All-rotation-%20outputs.png)


<details>
<summary>Quick check: What size is the result after turning a 4 × 7 matrix by 270°? By 180°?</summary>

270°: `7 × 4`. 180°: `4 × 7`. Both outputs have 28 cells.

</details>

### Create the result in C++

```cpp
// For 90° or 270°: m rows, n columns
vector<vector<int>> result(m, vector<int>(n, 0));
```

Read this as: create `m` rows, each with `n` elements initialized to zero. For 180°, use `result(n, vector<int>(m, 0))` instead.

### Create the result in JavaScript

```javascript
// For 90° or 270°: m rows, n columns
const result = Array.from(
    { length: m },
    () => new Array(n).fill(0)
);
```

`Array.from` creates each row separately. For 180°, use `length: n` and `new Array(m)` instead.

> **Chapter convention:** We use normal rectangular arrays with equal-length rows. The functions return an empty array for empty input or input with no columns. Positive angles mean clockwise rotation in our examples.

---

# Part B — Master the Main Algorithms

### Before you code: the universal four-step idea

```text
┌──────────────────────────────┐
│ 1. Read the input dimensions │
└──────────────┬───────────────┘
               ↓
┌──────────────────────────────┐
│ 2. Create the result matrix │
└──────────────┬───────────────┘
               ↓
┌──────────────────────────────┐
│ 3. Visit every source cell   │
│    and calculate destination │
└──────────────┬───────────────┘
               ↓
┌──────────────────────────────┐
│ 4. Return the rotated result │
└──────────────────────────────┘
```

For a 90°, 180° or 270° rotation, the steps stay the same. Only the output shape and destination formula change.

## 5. 90° Clockwise Rotation

Clockwise means turning in the direction of the hands of a clock.

![90 Deg](./Images/90Deg.png)

```text
Original matrix          90° clockwise
       0   1   2                0   1   2 
     ┌───┬───┬───┐            ┌───┬───┬───┐
  0  │ 1 │ 2 │ 3 │         0  │ 7 │ 4 │ 1 │
     ├───┼───┼───┤            ├───┼───┼───┤
  1  │ 4 │ 5 │ 6 │  ──►    1  │ 8 │ 5 │ 2 │
     ├───┼───┼───┤            ├───┼───┼───┤
  2  │ 7 │ 8 │ 9 │         2  │ 9 │ 6 │ 3 │
     └───┴───┴───┘            └───┴───┴───┘
```

<details>
<summary>Predict before reading: Where will the original 3 go?</summary>

It moves from `[0][2]` to `[2][2]`, the bottom-right corner.

</details>

### Step 1: Observe the movement

Look at the first row: `1 2 3`. It becomes the last column, from top to bottom.

```text
Original row             New column

1  2  3                       1
                              2
                              3
```

The same thing happens with the other rows:

```text
Row 0 (1, 2, 3)  ───►  Column 2
Row 1 (4, 5, 6)  ───►  Column 1
Row 2 (7, 8, 9)  ───►  Column 0
```

### Step 2: Find the new row and column

Look at the elements `1, 2, 3`. Their old column indices are `0, 1, 2`. In the rotated matrix, their new row indices are also `0, 1, 2`.

So the new row is simply `j`.

The old row index becomes the new column, but in reverse order: `0 → 2`, `1 → 1`, `2 → 0`. We already know how to reverse an index: `n - 1 - i`.

```text
Old position:  (i, j)
New row:        j
New column:     n - 1 - i
```

### Step 3: Write the formula

```cpp
result[j][n - 1 - i] = matrix[i][j];
```

**Memory trick:** Clockwise → first row goes to the last column.

**Follow one complete row:** each original row fills a different column in the result.

```text
Row 0 highlighted         Column 2 highlighted
┌─────┬─────┬─────┐       ┌─────┬─────┬─────┐
│ [1] │ [2] │ [3] │       │  7  │  4  │ [1] │
├─────┼─────┼─────┤       ├─────┼─────┼─────┤
│  4  │  5  │  6  │  ──►  │  8  │  5  │ [2] │
├─────┼─────┼─────┤       ├─────┼─────┼─────┤
│  7  │  8  │  9  │       │  9  │  6  │ [3] │
└─────┴─────┴─────┘       └─────┴─────┴─────┘
```

The brackets show the same three elements before and after the turn. Their order is preserved from top to bottom.


Why does the formula contain `n` and not `m`? The new column comes from the **old row**. We reverse the old row using its original length, which is `n`.

```text
Old row i       ── reverse ──►  n - 1 - i  (new column)
Old column j    ── keep ─────►  j          (new row)

result[ new row ][ new column ] = matrix[i][j]
result[    j    ][ n - 1 - i  ] = matrix[i][j]
```

The formula on the left of the assignment is the destination. The expression on the right is the value we read. Keep these two roles separate.

### Step 4: Dry run (one element at a time)

Take `n = 3`, `m = 3`. Initially, the result has three rows and three columns.

**Iteration 1:** `i = 0`, `j = 0`, current value = `1`.

```text
New row    = j = 0
New column = 3 - 1 - 0 = 2
result[0][2] = 1

.  .  1
.  .  .
.  .  .
```

**Iteration 2:** `i = 0`, `j = 1`, current value = `2`.

```text
New row    = 1
New column = 3 - 1 - 0 = 2
result[1][2] = 2

.  .  1
.  .  2
.  .  .
```

**Iteration 3:** `i = 0`, `j = 2`, current value = `3`.

```text
New row    = 2
New column = 3 - 1 - 0 = 2
result[2][2] = 3

.  .  1
.  .  2
.  .  3
```

The first row is now fully stored in the last column. Continue exactly the same way for the other rows.

| Step | i | j | Value | New row | New column | Assignment |
|---:|---:|---:|---:|---:|---:|---|
| 1 | 0 | 0 | 1 | 0 | 2 | `result[0][2] = 1` |
| 2 | 0 | 1 | 2 | 1 | 2 | `result[1][2] = 2` |
| 3 | 0 | 2 | 3 | 2 | 2 | `result[2][2] = 3` |
| 4 | 1 | 0 | 4 | 0 | 1 | `result[0][1] = 4` |
| 5 | 1 | 1 | 5 | 1 | 1 | `result[1][1] = 5` |
| 6 | 1 | 2 | 6 | 2 | 1 | `result[2][1] = 6` |
| 7 | 2 | 0 | 7 | 0 | 0 | `result[0][0] = 7` |
| 8 | 2 | 1 | 8 | 1 | 0 | `result[1][0] = 8` |
| 9 | 2 | 2 | 9 | 2 | 0 | `result[2][0] = 9` |

```text
After row 0     After row 1     After row 2

.  .  1         .  4  1         7  4  1
.  .  2   ──►   .  5  2   ──►   8  5  2
.  .  3         .  6  3         9  6  3
```

### Step 5: Algorithm in simple words

1. Count the rows and columns of the original matrix.
2. Create a new matrix of size `m × n`.
3. Visit each original element using two loops.
4. Store it at `result[j][n - 1 - i]`.
5. Return the result.

### Pseudocode (useful in exams)

```text
ROTATE_CLOCKWISE(matrix):
    if matrix is empty or has no columns:
        return empty matrix
    n = number of rows
    m = number of columns
    create result with m rows and n columns

    for i = 0 to n - 1:
        for j = 0 to m - 1:
            newRow = j
            newCol = n - 1 - i
            result[newRow][newCol] = matrix[i][j]

    return result
```

Writing `newRow` and `newCol` separately is often easier for beginners. Once you are comfortable, you can combine them in one assignment.

### C++ solution

```cpp
#include <vector>
using namespace std;

vector<vector<int>> rotate90Clockwise(const vector<vector<int>>& matrix) {
    if (matrix.empty() || matrix[0].empty()) return {};

    int n = matrix.size();     // Rows
    int m = matrix[0].size();  // Columns

    vector<vector<int>> result(m, vector<int>(n, 0));

    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
            // Place the current element at its new position
            result[j][n - 1 - i] = matrix[i][j];
        }
    }

    return result;
}
```

### JavaScript solution

```javascript
function rotate90Clockwise(matrix) {
    if (matrix.length === 0 || matrix[0].length === 0) return [];

    const n = matrix.length;
    const m = matrix[0].length;

    const result = Array.from(
        { length: m },
        () => new Array(n).fill(0)
    );

    for (let i = 0; i < n; i++) {
        for (let j = 0; j < m; j++) {
            result[j][n - 1 - i] = matrix[i][j];
        }
    }

    return result;
}
```

**Time:** O(n × m) | **Space for the result:** O(n × m)

### Understand the code line by line

| Code | What it does |
|---|---|
| Empty-input check | Avoids trying to read a row that does not exist. |
| `n` and `m` | Store original row and column counts. |
| Create `result` | Allocate `m` rows with `n` cells in each row. |
| Outer loop (`i`) | Select the original row. |
| Inner loop (`j`) | Select the original column. |
| `result[j][n - 1 - i] = matrix[i][j]` | Copy one value into its clockwise position. |
| `return result` | Give back the finished matrix. |

To run the JavaScript solution after defining `rotate90Clockwise`:

```javascript
const input = [[1, 2, 3], [4, 5, 6]];
console.log(rotate90Clockwise(input));
// [[4, 1], [5, 2], [6, 3]]
console.log(input);
// [[1, 2, 3], [4, 5, 6]] -- unchanged
```

For C++, add the following `main` after the C++ function and include `<iostream>`:

```cpp
#include <iostream>
int main() {
    vector<vector<int>> input = {{1, 2, 3}, {4, 5, 6}};
    auto answer = rotate90Clockwise(input);
    for (const auto& row : answer) {
        for (int value : row) cout << value << ' ';
        cout << '\n';
    }
}
```

Expected output:

```text
4 1
5 2
6 3
```

### Quick check

What happens to `matrix[2][0]` (value 7)? It moves to `result[0][0]`. If you can calculate this without looking at the dry run, you understand the formula.

---

## 6. 90° Anticlockwise Rotation

Anticlockwise (also called counterclockwise) means turning in the opposite direction of the hands of a clock.

![90 Deg](./Images/90Deg-Anticlockwise%20Rotation.png)

```text
Original matrix          90° anticlockwise
       0   1   2                0   1   2 
     ┌───┬───┬───┐            ┌───┬───┬───┐
  0  │ 1 │ 2 │ 3 │         0  │ 3 │ 6 │ 9 │
     ├───┼───┼───┤            ├───┼───┼───┤
  1  │ 4 │ 5 │ 6 │  ──►    1  │ 2 │ 5 │ 8 │
     ├───┼───┼───┤            ├───┼───┼───┤
  2  │ 7 │ 8 │ 9 │         2  │ 1 │ 4 │ 7 │
     └───┴───┴───┘            └───┴───┴───┘
```

<details>
<summary>Predict before reading: Where does the original 1 move?</summary>

From `[0][0]` to `[2][0]`, the bottom-left corner.

</details>

### Step 1: Observe the movement

Look at the first column: `1, 4, 7`. It becomes the last row, from left to right.

```text
Original column          New row

1
4           ───►         1  4  7
7

Column 0 ───► Row 2
Column 1 ───► Row 1
Column 2 ───► Row 0
```

### Step 2: Find the new row and column

The old column `j` becomes the new row in reverse order. Since the original matrix has `m` columns, we use `m - 1 - j`.

The old row index `i` becomes the new column directly.

```text
Old position:  (i, j)
New row:        m - 1 - j
New column:     i
```

### Step 3: Write the formula

```cpp
result[m - 1 - j][i] = matrix[i][j];
```

**Memory trick:** Anticlockwise → first column goes to the last row.

**Follow one complete column:**

```text
Column 0 highlighted       Row 2 highlighted
┌─────┬─────┬─────┐        ┌─────┬─────┬─────┐
│ [1] │  2  │  3  │        │  3  │  6  │  9  │
├─────┼─────┼─────┤        ├─────┼─────┼─────┤
│ [4] │  5  │  6  │   ──►  │  2  │  5  │  8  │
├─────┼─────┼─────┤        ├─────┼─────┼─────┤
│ [7] │  8  │  9  │        │ [1] │ [4] │ [7] │
└─────┴─────┴─────┘        └─────┴─────┴─────┘
```

The first column is now the last row, and its values appear from left to right in the same order.


This time, it is the original column index that reverses. We use `m` because `m` is the number of original columns.

```text
Old row i       ── keep ─────►  i          (new column)
Old column j    ── reverse ──►  m - 1 - j  (new row)
```

The original first row also becomes the first column, but in reverse order: `3, 2, 1` from top to bottom. You can use either observation to confirm the formula.

### Step 4: Dry run

For the first element `1`, `i = 0`, `j = 0` and `m = 3`.

```text
New row    = 3 - 1 - 0 = 2
New column = 0
result[2][0] = 1

.  .  .
.  .  .
1  .  .
```

For the next element `2`, `i = 0`, `j = 1`.

```text
result[3 - 1 - 1][0] = 2
result[1][0] = 2

.  .  .
2  .  .
1  .  .
```

| Step | Original position | Value | New position |
|---:|---|---:|---|
| 1 | (0, 0) | 1 | (2, 0) |
| 2 | (0, 1) | 2 | (1, 0) |
| 3 | (0, 2) | 3 | (0, 0) |
| 4 | (1, 0) | 4 | (2, 1) |
| 5 | (1, 1) | 5 | (1, 1) |
| 6 | (1, 2) | 6 | (0, 1) |
| 7 | (2, 0) | 7 | (2, 2) |
| 8 | (2, 1) | 8 | (1, 2) |
| 9 | (2, 2) | 9 | (0, 2) |

```text
After row 0     After row 1     After row 2

3  .  .         3  6  .         3  6  9
2  .  .   ──►   2  5  .   ──►   2  5  8
1  .  .         1  4  .         1  4  7
```

The algorithm is exactly the same as clockwise rotation. Create `m × n` cells, run the same loops, and change only the assignment.

For the third iteration (`i = 0`, `j = 2`), we store `result[3 - 1 - 2][0] = 3`, or `result[0][0] = 3`.

```text
3  .  .
2  .  .
1  .  .
```

That completes the first original row. The second original row fills result column 1, and the third fills result column 2.

**Algorithm:** Read the original dimensions, create `m × n` result cells, traverse the original matrix, calculate `newRow = m - 1 - j` and `newCol = i`, copy the current value, then return the result.

<details>
<summary>Try it: Where does 8 at [2][1] move?</summary>

`newRow = 3 - 1 - 1 = 1` and `newCol = 2`. So `result[1][2] = 8`.

</details>

### C++ solution

```cpp
#include <vector>
using namespace std;

vector<vector<int>> rotate90Anticlockwise(const vector<vector<int>>& matrix) {
    if (matrix.empty() || matrix[0].empty()) return {};

    int n = matrix.size();     // Rows
    int m = matrix[0].size();  // Columns

    vector<vector<int>> result(m, vector<int>(n, 0));

    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
            // Place the current element at its new position
            result[m - 1 - j][i] = matrix[i][j];
        }
    }

    return result;
}
```

### JavaScript solution

```javascript
function rotate90Anticlockwise(matrix) {
    if (matrix.length === 0 || matrix[0].length === 0) return [];

    const n = matrix.length;
    const m = matrix[0].length;

    const result = Array.from(
        { length: m },
        () => new Array(n).fill(0)
    );

    for (let i = 0; i < n; i++) {
        for (let j = 0; j < m; j++) {
            result[m - 1 - j][i] = matrix[i][j];
        }
    }

    return result;
}
```

**Time:** O(n × m) | **Space for the result:** O(n × m)

---

## 7. 180° Rotation

A 180° rotation is half a turn. Clockwise and anticlockwise give the same answer.

![90 Deg](./Images/180Deg-Matrix%20Rotation.png)



For a half turn, the top-left goes to the bottom-right. The middle value of an odd square stays in the middle.

### Step 1: Observe the movement

The first row becomes the last row, but its values are reversed.

```text
Original row 0: 1  2  3  ───►  New row 2: 3  2  1
Original row 1: 4  5  6  ───►  New row 1: 6  5  4
Original row 2: 7  8  9  ───►  New row 0: 9  8  7
```

Rows stay rows. Columns stay columns. Both indices are reversed.

### Step 2: Find the formula

```text
New row    = n - 1 - i
New column = m - 1 - j
```

```cpp
result[n - 1 - i][m - 1 - j] = matrix[i][j];
```

**Memory trick:** 180° → reverse both indices. The result size remains `n × m`.

**Follow the opposite corners:**

```text
Original matrix                180° rotation
        0     1     2                  0     1     2  
     ┌─────┬─────┬─────┐            ┌─────┬─────┬─────┐
  0  │ [1] │  2  │  3  │         0  │ [9] │  8  │  7  │
     ├─────┼─────┼─────┤            ├─────┼─────┼─────┤
  1  │  4  │  5  │  6  │  ──►    1  │  6  │  5  │  4  │
     ├─────┼─────┼─────┤            ├─────┼─────┼─────┤
  2  │  7  │  8  │ [9] │         2  │  3  │  2  │ [1] │
     └─────┴─────┴─────┘            └─────┴─────┴─────┘
```

The top-left element travels to the bottom-right, and the bottom-right travels to the top-left. The middle element remains at the center in this odd-sized square.


```text
Old row i       ── reverse ──►  n - 1 - i (new row)
Old column j    ── reverse ──►  m - 1 - j (new column)
```

Unlike 90° rotation, we do not exchange the roles of the indices. This is why the shape of a rectangular matrix remains unchanged after 180°.

### Step 3: Dry run

For the first element `1`, `i = 0`, `j = 0`.

```text
New row    = 3 - 1 - 0 = 2
New column = 3 - 1 - 0 = 2
result[2][2] = 1
```

| Original position | Value | New position |
|---|---:|---|
| (0, 0) | 1 | (2, 2) |
| (0, 1) | 2 | (2, 1) |
| (0, 2) | 3 | (2, 0) |
| (1, 0) | 4 | (1, 2) |
| (1, 1) | 5 | (1, 1) |
| (1, 2) | 6 | (1, 0) |
| (2, 0) | 7 | (0, 2) |
| (2, 1) | 8 | (0, 1) |
| (2, 2) | 9 | (0, 0) |

```text
After row 0     After row 1     After row 2

.  .  .         .  .  .         9  8  7
.  .  .   ──►   6  5  4   ──►   6  5  4
3  2  1         3  2  1         3  2  1
```

### C++ solution

```cpp
#include <vector>
using namespace std;

vector<vector<int>> rotate180(const vector<vector<int>>& matrix) {
    if (matrix.empty() || matrix[0].empty()) return {};

    int n = matrix.size();     // Rows
    int m = matrix[0].size();  // Columns

    vector<vector<int>> result(n, vector<int>(m, 0));

    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
            // Place the current element at its new position
            result[n - 1 - i][m - 1 - j] = matrix[i][j];
        }
    }

    return result;
}
```

### JavaScript solution

```javascript
function rotate180(matrix) {
    if (matrix.length === 0 || matrix[0].length === 0) return [];

    const n = matrix.length;
    const m = matrix[0].length;

    const result = Array.from(
        { length: n },
        () => new Array(m).fill(0)
    );

    for (let i = 0; i < n; i++) {
        for (let j = 0; j < m; j++) {
            result[n - 1 - i][m - 1 - j] = matrix[i][j];
        }
    }

    return result;
}
```

**Time:** O(n × m) | **Space for the result:** O(n × m)

---

### Compare the three main algorithms

| What changes? | 90° clockwise | 90° anticlockwise | 180° |
|---|---|---|---|
| Original traversal | Same | Same | Same |
| Result dimensions | `m × n` | `m × n` | `n × m` |
| New row | `j` | `m - 1 - j` | `n - 1 - i` |
| New column | `n - 1 - i` | `i` | `m - 1 - j` |

<details>
<summary>Mini challenge: Rotate [[1,2,3],[4,5,6]] by 180°.</summary>

```text
6  5  4
3  2  1
```

The result is still `2 × 3`. Both axes are reversed.

</details>

### Bonus: the 180° rotation as a reversed flat array

A 180° turn is also equivalent to reading the whole matrix in row-major order and reversing that sequence before filling a matrix of the original shape.

```text
1  2  3     flatten     [1, 2, 3, 4, 5, 6]
4  5  6        →                 ↓ reverse
                        [6, 5, 4, 3, 2, 1]
                                 ↓ reshape
                              6  5  4
                              3  2  1
```

Why? The old flat index `i*m+j` becomes `n*m-1-(i*m+j)`, which is the flat index of `(n-1-i, m-1-j)`. You do not need to actually flatten or reverse the array; the direct formula already does this in one pass.

## 8. 270°, 360° and Multiple Rotations

You do not need a new formula for every angle. After four 90° turns, the matrix returns to its original position.

![90 Deg](./Images/270Deg-and-360Deg-Matrix-Rotation.png)

| Requested rotation | Same as |
|---|---|
| 270° clockwise | 90° anticlockwise |
| 270° anticlockwise | 90° clockwise |
| 180° clockwise | 180° anticlockwise |
| 360° | No change |
| 450° clockwise | 90° clockwise |
| 540° clockwise | 180° |

### What if the question asks us to rotate K times?

Suppose the question asks for 1001 clockwise rotations, each of 90°. Doing 1001 separate rotations is unnecessary.

```cpp
k = k % 4;  // For nonnegative k
```

`1001 % 4 = 1`. We only need one clockwise rotation.

| k % 4 | What to do |
|---:|---|
| 0 | Keep the original orientation |
| 1 | Rotate 90° clockwise |
| 2 | Rotate 180° |
| 3 | Rotate 90° anticlockwise |

For negative counts, use `((k % 4) + 4) % 4`. A negative count means turns in the opposite direction.

When the question gives an angle in degrees rather than a number of turns, use:

```cpp
angle = ((angle % 360) + 360) % 360;
```

For example, `-90` becomes `270`, which means 90° anticlockwise under our clockwise-positive convention. The usual matrix rotation problems use multiples of 90°, not arbitrary angles like 45°.

### Direct assignments for the remaining angles

```cpp
// 270° clockwise = 90° anticlockwise (m × n result)
result[m - 1 - j][i] = matrix[i][j];

// 270° anticlockwise = 90° clockwise (m × n result)
result[j][n - 1 - i] = matrix[i][j];

// 360° (only when a separate copy is required)
result[i][j] = matrix[i][j];
```

These are separate alternatives. Use only the line that matches the question. If no independent copy is required after a complete turn, there is nothing to move.

<details>
<summary>Try it: K = 18 clockwise turns. Which algorithm should you use?</summary>

`18 % 4 = 2`, so use the 180° formula once. There is no need to run the rotation 18 times.

</details>

## 9. Rectangular Matrices

Many students learn rotation with a square matrix but get an error when the matrix is rectangular. This is because the number of rows and columns is no longer the same.

![Rectangular Matrices](./Images/Rotation-of-Rectangular-Matrices.png)

![Rectangular Matrices](./Images/All-rotation-%20outputs.png)

Here, `n = 2` and `m = 4`. For clockwise rotation, consider the value `4` at `(0, 3)`.

```text
New row    = j = 3
New column = n - 1 - i = 2 - 1 - 0 = 1

result[3][1] = 4
```

If you accidentally used `m - 1 - i`, the new column would be `3`. But the result only has two columns (indices 0 and 1). That would be an invalid position.

**Lesson:** the formulas do not change. Just use the correct original dimensions and allocate the correct output size.

### Complete rectangular example — 2 × 4

```text
Original (2 × 4)       90° CW (4 × 2)      90° ACW (4 × 2)     180° (2 × 4)
1  2  3  4             5  1                4  8                 8  7  6  5
5  6  7  8             6  2                3  7                 4  3  2  1
                       7  3                2  6
                       8  4                1  5
```

Use `n = 2`, `m = 4` in every calculation below. These are **original** dimensions.

**Visual dry run: clockwise rotation of a 2 × 4 matrix**

Start with a result containing four rows and two columns. The dot is just a visual placeholder for an unfilled cell.

```text
Input: 2 × 4            Empty result: 4 × 2
┌───┬───┬───┬───┐       ┌───┬───┐
│ 1 │ 2 │ 3 │ 4 │       │ . │ . │
├───┼───┼───┼───┤       ├───┼───┤
│ 5 │ 6 │ 7 │ 8 │       │ . │ . │
└───┴───┴───┴───┘  ──►  ├───┼───┤
                        │ . │ . │
                        ├───┼───┤
                        │ . │ . │
                        └───┴───┘
```

Process the first row. Each value goes to column `1`, because `n - 1 - i = 2 - 1 - 0 = 1`.

```text
Original unchanged       After processing row 0
┌───┬───┬───┬───┐        ┌───┬───┐
│ 1 │ 2 │ 3 │ 4 │        │ . │ 1 │
├───┼───┼───┼───┤        ├───┼───┤
│ 5 │ 6 │ 7 │ 8 │        │ . │ 2 │
└───┴───┴───┴───┘   ──►  ├───┼───┤
                         │ . │ 3 │
                         ├───┼───┤
                         │ . │ 4 │
                         └───┴───┘
```

Process the second row. Each value goes to column `0`, because `n - 1 - i = 2 - 1 - 1 = 0`.

```text
Original unchanged       After processing row 1
┌───┬───┬───┬───┐        ┌───┬───┐
│ 1 │ 2 │ 3 │ 4 │        │ 5 │ 1 │
├───┼───┼───┼───┤        ├───┼───┤
│ 5 │ 6 │ 7 │ 8 │        │ 6 │ 2 │
└───┴───┴───┴───┘   ──►  ├───┼───┤
                         │ 7 │ 3 │
                         ├───┼───┤
                         │ 8 │ 4 │
                         └───┴───┘
```

The result is complete. No separate formula is required for rectangular matrices.


| Value | Source `(i,j)` | 90° CW destination | 90° ACW destination | 180° destination |
|---:|---|---|---|---|
| 1 | (0,0) | (0,1) | (3,0) | (1,3) |
| 2 | (0,1) | (1,1) | (2,0) | (1,2) |
| 3 | (0,2) | (2,1) | (1,0) | (1,1) |
| 4 | (0,3) | (3,1) | (0,0) | (1,0) |
| 5 | (1,0) | (0,0) | (3,1) | (0,3) |
| 6 | (1,1) | (1,0) | (2,1) | (0,2) |
| 7 | (1,2) | (2,0) | (1,1) | (0,1) |
| 8 | (1,3) | (3,0) | (0,1) | (0,0) |

### Try the opposite shape — 4 × 2

<details>
<summary>Predict the 90° clockwise output of [[1,2],[3,4],[5,6],[7,8]].</summary>

```text
7  5  3  1
8  6  4  2
```

The result is `2 × 4`. The same formula works without any special case.

</details>

### A larger example — 6 × 6 matrix

A bigger matrix uses exactly the same logic. For a 90° clockwise turn, the first row fills column 5, and the final row fills column 0.

```text
Original (6 × 6)                 90° clockwise (6 × 6)
 1  2  3  4  5  6                31 25 19 13  7  1
 7  8  9 10 11 12                32 26 20 14  8  2
13 14 15 16 17 18       ──►      33 27 21 15  9  3
19 20 21 22 23 24                34 28 22 16 10  4
25 26 27 28 29 30                35 29 23 17 11  5
31 32 33 34 35 36                36 30 24 18 12  6
```

Try value `22` at `(3,3)`: its destination is `(3, 6-1-3) = (3,2)`. Look at the result to verify it. The algorithm still visits only 36 cells.

## 10. How to Find the Formula Without Memorizing

Imagine you forgot every formula during an interview. What can you do? Draw a small `2 × 3` matrix and move the corners first.

```text
A  B  C
D  E  F
```

For a clockwise turn, the result is:

```text
D  A
E  B
F  C
```

Look at two directions:

- Move right in the original matrix (`A → B → C`). In the result, the same elements move down. So increasing `j` increases the new row.
- Move down in the original matrix (`A → D`). In the result, these elements move left. So increasing `i` decreases the new column.

That is all we need: `newRow = j`, `newCol = n - 1 - i`.

Use the same method for anticlockwise rotation:

```text
C  F
B  E
A  D
```

Moving right in the original now means moving up in the result. Moving down in the original means moving right in the result. Therefore `newRow = m - 1 - j`, `newCol = i`.

### A quick way to check your answer: the four corners

Label the corners `A`, `B`, `C`, and `D`. The interior cells are marked with dots.

```text
Original corners       90° clockwise
┌───┬───┬───┐          ┌───┬───┬───┐
│ A │ . │ B │          │ C │ . │ A │
├───┼───┼───┤          ├───┼───┼───┤
│ . │ . │ . │     ──►  │ . │ . │ . │
├───┼───┼───┤          ├───┼───┼───┤
│ C │ . │ D │          │ D │ . │ B │
└───┴───┴───┘          └───┴───┴───┘
```

For a 90° clockwise turn, the corner cycle is `A → B → D → C → A` when we refer to the original corner **positions**. This diagram is a quick direction check, not a complete proof of the formula.


| Original corner | 90° CW | 90° ACW | 180° |
|---|---|---|---|
| Top-left | Top-right | Bottom-left | Bottom-right |
| Top-right | Bottom-right | Top-left | Bottom-left |
| Bottom-left | Top-left | Bottom-right | Top-right |
| Bottom-right | Bottom-left | Top-right | Top-left |

If a formula places a corner in the wrong position, check the direction or the reversed index. Also test a rectangular matrix: it helps catch mistakes with `n` and `m`.

### The common pattern

| Operation | What happens to the indices? |
|---|---|
| 90° CW | Swap them and reverse the old row index |
| 90° ACW | Swap them and reverse the old column index |
| 180° | Reverse both indices without swapping |
| 360° | Keep both indices unchanged |

---

# Part C — Level Up (Read After the Basics)

## 11. Two Ways to Write the Same Algorithm

Until now, we have followed each original element. There is another way to think about the problem.

### Method 1: Push (source to destination)

Question: **Where should this original element go?**

```cpp
result[j][n - 1 - i] = matrix[i][j];
```

Here we visit the original matrix. For every original cell, we calculate the new location. This is the easiest approach when you are learning.

### Method 2: Pull (destination to source)

Question: **Which original element should come into this result cell?**

For a clockwise turn, result row `r` came from original column `j`. Result column `c` came from original row `n - 1 - c`.

```cpp
// Visit the result, not the original matrix.
for (int r = 0; r < m; r++) {
    for (int c = 0; c < n; c++) {
        result[r][c] = matrix[n - 1 - c][r];
    }
}
```

For example, to fill the top-left cell of a clockwise-rotated 3 × 3 matrix, read `matrix[3 - 1 - 0][0]`, which is `7`.

| Rotation | Push: visit source (i, j) | Pull: visit result (r, c) |
|---|---|---|
| 90° CW | `result[j][n-1-i] = matrix[i][j]` | `result[r][c] = matrix[n-1-c][r]` |
| 90° ACW | `result[m-1-j][i] = matrix[i][j]` | `result[r][c] = matrix[c][m-1-r]` |
| 180° | `result[n-1-i][m-1-j] = matrix[i][j]` | `result[r][c] = matrix[n-1-r][m-1-c]` |

Both methods produce the same output with the same time and space complexity. Pull is especially useful when a question asks for the value at only one rotated position.

**Visual difference:** both methods copy exactly the same value, but they start from different questions.

```text
PUSH: Start at a known source cell

matrix[0][0]              result[0][2]
┌─────┬─────┬─────┐       ┌─────┬─────┬─────┐
│ [1] │  2  │  3  │       │  7  │  4  │ [1] │
├─────┼─────┼─────┤       ├─────┼─────┼─────┤
│  4  │  5  │  6  │  ──►  │  8  │  5  │  2  │
├─────┼─────┼─────┤       ├─────┼─────┼─────┤
│  7  │  8  │  9  │       │  9  │  6  │  3  │
└─────┴─────┴─────┘       └─────┴─────┴─────┘

PULL: Start at a known destination cell

matrix[2][0]              result[0][0]
┌─────┬─────┬─────┐       ┌─────┬─────┬─────┐
│  1  │  2  │  3  │       │ [7] │  4  │  1  │
├─────┼─────┼─────┤       ├─────┼─────┼─────┤
│  4  │  5  │  6  │  ◄──  │  8  │  5  │  2  │
├─────┼─────┼─────┤       ├─────┼─────┼─────┤
│ [7] │  8  │  9  │       │  9  │  6  │  3  │
└─────┴─────┴─────┘       └─────┴─────┴─────┘
```

The arrows in the pull diagram show the direction of the **lookup**, not the direction of the actual data copy. The value is still read from `matrix` and written into `result`.


### When is the pull approach useful? A real interview variation

Suppose a `3 × 4` matrix is rotated 90° clockwise. The interviewer asks: **What value will appear at result[2][1]?** There is no need to build the entire answer.

```text
Original
1   2   3   4
5   6   7   8
9  10  11  12

Rotated result has size 4 × 3.
r = 2, c = 1
Original row    = n - 1 - c = 3 - 1 - 1 = 1
Original column = r = 2
Answer = matrix[1][2] = 7
```

```javascript
// Assumes the input and the requested output position are valid.
function getClockwiseCell(matrix, r, c) {
    return matrix[matrix.length - 1 - c][r];
}
```

This takes O(1) time and O(1) extra space because we only read one cell. It is a different task from building the full rotated matrix.

## 12. Why Does the Algorithm Work?

You do not need complicated mathematics to explain why this solution is correct. Take 90° clockwise rotation as an example.

### Check 1: Does each element go inside the result?

The new row is `j`. The original column index goes from `0` to `m - 1`, which is exactly the range of the result's rows.

The new column is `n - 1 - i`. It goes from `n - 1` down to `0`, which is exactly the range of the result's columns.

So every destination is valid.

### Check 2: Can two different elements go to the same cell?

Imagine two different original positions reach the same new position `(r, c)`. We can work backwards:

```text
j = r
i = n - 1 - c
```

There is only one possible original position for that destination. So two different original positions cannot reach the same result cell.

### Check 3: Is every result cell filled?

**See why no cells collide:** use different letters for each original cell, so repeated numeric values cannot hide a mapping mistake.

```text
6 original cells         6 unique destinations
       0   1   2                0   1 
     ┌───┬───┬───┐            ┌───┬───┐
  0  │ A │ B │ C │         0  │ D │ A │
     ├───┼───┼───┤            ├───┼───┤
  1  │ D │ E │ F │  ──►    1  │ E │ B │
     └───┴───┴───┘            ├───┼───┤
                           2  │ F │ C │
                              └───┴───┘
```

Every letter appears exactly once in the result. For example, `E` at `[1][1]` moves to `[1][0]`; no other original position can map to that same destination.


We visit all `n × m` original cells. The result also has `n × m` cells. Since every destination is valid and different, all result cells are filled exactly once.

The other rotations work for the same reason: swapping and reversing indices can always be undone.

> **Interview term:** A one-to-one mapping that fills every destination is called a bijection. You can simply say that every element goes to exactly one valid and unique position.

### Optional interview concept: loop invariant

A loop invariant is something that remains true as a loop runs. Here, after each iteration, every element we have processed is already in its correct result cell, and the original matrix has not changed. The next iteration keeps this statement true. When the loop finishes, the entire result is correct.

## 13. One Function for All Standard Rotations

Instead of writing three separate functions, we can combine their logic. First, reduce the angle to a value between 0 and 359. Then choose the correct dimensions and formula.

### C++ solution

```cpp
#include <vector>
#include <stdexcept>
using namespace std;

vector<vector<int>> rotateMatrix(const vector<vector<int>>& matrix, int angle) {
    angle = ((angle % 360) + 360) % 360;
    if (angle % 90 != 0) {
        throw invalid_argument("Use a multiple of 90 degrees");
    }
    if (matrix.empty() || matrix[0].empty()) return {};

    int n = matrix.size();
    int m = matrix[0].size();

    // A full turn does not change the positions.
    if (angle == 0) return matrix;

    // 90 and 270 degrees exchange rows and columns.
    bool swapSize = (angle == 90 || angle == 270);
    int rows = swapSize ? m : n;
    int cols = swapSize ? n : m;
    vector<vector<int>> result(rows, vector<int>(cols, 0));

    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
            if (angle == 90) {
                result[j][n - 1 - i] = matrix[i][j];
            } else if (angle == 180) {
                result[n - 1 - i][m - 1 - j] = matrix[i][j];
            } else {
                // The only remaining angle is 270 degrees clockwise.
                result[m - 1 - j][i] = matrix[i][j];
            }
        }
    }
    return result;
}
```

### JavaScript solution

```javascript
function rotateMatrix(matrix, angle) {
    if (!Number.isSafeInteger(angle) || angle % 90 !== 0) {
        throw new Error("Use a multiple of 90 degrees");
    }
    angle = ((angle % 360) + 360) % 360;
    if (matrix.length === 0 || matrix[0].length === 0) return [];

    const n = matrix.length;
    const m = matrix[0].length;

    // Return a separate copy when no rotation is needed.
    if (angle === 0) return matrix.map(row => [...row]);

    const swapSize = angle === 90 || angle === 270;
    const rows = swapSize ? m : n;
    const cols = swapSize ? n : m;
    const result = Array.from({ length: rows }, () => new Array(cols).fill(0));

    for (let i = 0; i < n; i++) {
        for (let j = 0; j < m; j++) {
            if (angle === 90) {
                result[j][n - 1 - i] = matrix[i][j];
            } else if (angle === 180) {
                result[n - 1 - i][m - 1 - j] = matrix[i][j];
            } else {
                result[m - 1 - j][i] = matrix[i][j];
            }
        }
    }
    return result;
}
```

### Try it yourself

```javascript
const matrix = [[1, 2, 3], [4, 5, 6]];
console.log(rotateMatrix(matrix, 90));  // [[4,1], [5,2], [6,3]]
console.log(rotateMatrix(matrix, -90)); // [[3,6], [2,5], [1,4]]
console.log(rotateMatrix(matrix, 180)); // [[6,5,4], [3,2,1]]
console.log(rotateMatrix(matrix, 450)); // Same as 90
console.log(rotateMatrix(matrix, 360)); // Copy of original
```

To rotate `k` times (each turn is 90°), call `rotateMatrix(matrix, (((k % 4) + 4) % 4) * 90)`. Reducing `k` first avoids multiplying a very large count unnecessarily.

### Extension: validation and large rotation counts

Most coding platforms guarantee a rectangular, nonempty matrix. Real applications may not. A ragged array such as `[[1,2,3],[4,5]]` has missing cells, so our regular rotation formulas do not define a rectangular result. Reject it rather than silently padding it.

```text
Valid matrix             Ragged (not rectangular)
┌───┬───┬───┐            ┌───┬───┬───┐
│ 1 │ 2 │ 3 │            │ 1 │ 2 │ 3 │
├───┼───┼───┤            ├───┼───┼───┘
│ 4 │ 5 │ 6 │            │ 4 │ 5 │   missing cell
└───┴───┴───┘            └───┴───┘
```

The earlier functions deliberately assume equal-length rows. Here is a wrapper for inputs that need checking. It reuses `rotateMatrix` from above.

```javascript
function rotateChecked(matrix, angle) {
    if (!Array.isArray(matrix) || !matrix.every(Array.isArray)) {
        throw new TypeError("Expected a 2D array");
    }
    const m = matrix.length ? matrix[0].length : 0;
    if (!matrix.every(row => row.length === m)) {
        throw new Error("All rows must have the same length");
    }
    return rotateMatrix(matrix, angle);
}
```

```cpp
// Uses rotateMatrix() above, with <vector> and <stdexcept>.
vector<vector<int>> rotateChecked(const vector<vector<int>>& matrix, int angle) {
    if (!matrix.empty()) {
        for (const auto& row : matrix) {
            if (row.size() != matrix[0].size()) {
                throw invalid_argument("All rows must have the same length");
            }
        }
    }
    return rotateMatrix(matrix, angle);
}
```

Checking row lengths costs O(n) time and O(1) working space for ordinary dense arrays. JavaScript examples assume dense arrays, not sparse arrays with missing entries.

For huge `k`, normalize the number of quarter turns *before* multiplying by 90. In JavaScript, use `BigInt` if the count is beyond the safe integer range:

```javascript
const k = 100000000000000000003n;
const turns = Number(((k % 4n) + 4n) % 4n);
// turns = 3, so call rotateMatrix(matrix, 270)
```

In C++, if `k` fits a `long long`, use `int turns = static_cast<int>(((k % 4) + 4) % 4);`. The normalized number is only 0, 1, 2 or 3. For larger counts, read decimal digits as a string and calculate the remainder modulo 4 digit by digit.

## 14. Practise with a Dry-Run Tool

Copy this short JavaScript program into a browser console or a `.js` file and run it with Node.js. It prints each move and the current state of the answer. Change the input or angle to practise.

```javascript
function traceRotation(matrix, angle = 90) {
    if (!Number.isSafeInteger(angle) || angle % 90 !== 0) {
        throw new Error("Use a multiple of 90 degrees");
    }
    if (!matrix.length || !matrix[0].length) return [];
    angle = ((angle % 360) + 360) % 360;
    const n = matrix.length, m = matrix[0].length;
    const swapSize = angle === 90 || angle === 270;
    const rows = swapSize ? m : n, cols = swapSize ? n : m;
    const result = Array.from({ length: rows }, () => new Array(cols).fill("."));
    let step = 0;

    console.table(matrix);
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < m; j++) {
            let r = i, c = j;
            if (angle === 90) [r, c] = [j, n - 1 - i];
            if (angle === 180) [r, c] = [n - 1 - i, m - 1 - j];
            if (angle === 270) [r, c] = [m - 1 - j, i];
            result[r][c] = matrix[i][j];
            console.log(`Step ${++step}: ${matrix[i][j]} moves from (${i},${j}) to (${r},${c})`);
            console.table(result);
        }
    }
    return result;
}

traceRotation([[1, 2, 3], [4, 5, 6]], 90);
```

Try a 6 × 6 matrix next. Before reading each printed move, calculate its destination yourself.

### Practice like an interactive lesson

Use the following sequence manually or with the dry-run tool above. Hide the answers until you have predicted them. The dot represents a cell not yet filled.

Input: `[[1, 2, 3], [4, 5, 6]]`. Rotation: 90° clockwise. Result dimensions: `3 × 2`.

<details>
<summary>Step 1 — Value 1 at (0,0): where does it go?</summary>

```text
.  1
.  .
.  .
```

Destination: `(0, 1)`.
</details>

<details>
<summary>Step 2 — Value 2 at (0,1): where does it go?</summary>

```text
.  1
.  2
.  .
```

Destination: `(1, 1)`.
</details>

<details>
<summary>Step 3 — Value 3 at (0,2): where does it go?</summary>

```text
.  1
.  2
.  3
```

Destination: `(2, 1)`.
</details>

<details>
<summary>Step 4 — Value 4 at (1,0): where does it go?</summary>

```text
4  1
.  2
.  3
```

Destination: `(0, 0)`.
</details>

<details>
<summary>Step 5 — Value 5 at (1,1): where does it go?</summary>

```text
4  1
5  2
.  3
```

Destination: `(1, 0)`.
</details>

<details>
<summary>Step 6 — Value 6 at (1,2): where does it go?</summary>

```text
4  1
5  2
6  3
```

Destination: `(2, 0)`. Rotation complete!
</details>

> On GitHub, the steps above expand when clicked. The JavaScript trace runs in a browser console or Node.js; a README itself does not execute JavaScript.

## 15. Recognize the Problem Pattern

Not every question containing the word "rotate" is asking for a 90° turn. Read the question carefully before choosing a formula.

| What the question asks | Technique |
|---|---|
| Turn the complete matrix | Whole-matrix rotation |
| Change rows into columns | Transpose |
| Mirror the matrix left to right | Horizontal flip |
| Mirror the matrix top to bottom | Vertical flip |
| Rotate a smaller square inside the matrix | Submatrix rotation |
| Move elements around a border by K places | Ring or layer rotation |
| Shift each row by K places | Circular array shift |
| Rotate an image by 45° | Geometric rotation; needs other techniques |

### Compare the first four patterns

```text
Original       Transpose       Left-right flip     Top-bottom flip
1  2  3        1  4  7          3  2  1             7  8  9
4  5  6        2  5  8          6  5  4             4  5  6
7  8  9        3  6  9          9  8  7             1  2  3
```

| Operation | Assignment | Result size |
|---|---|---|
| Transpose | `result[j][i] = matrix[i][j]` | m × n |
| Horizontal flip | `result[i][m-1-j] = matrix[i][j]` | n × m |
| Vertical flip | `result[n-1-i][j] = matrix[i][j]` | n × m |

A clockwise rotation can be understood as transpose followed by a left-right flip. An anticlockwise rotation is transpose followed by a top-bottom flip. This is useful for the next chapter, but we do not need to perform both operations separately in this chapter.

For a circular row shift, keep the row the same and change only the column:

```text
[1, 2, 3, 4] ── shift right by 1 ──► [4, 1, 2, 3]
```

```cpp
// Normalize k into 0 to m-1 first (m > 0).
result[i][(j + k) % m] = matrix[i][j];
```

### How to decide which pattern to use

```mermaid
flowchart TD
    A[Read the problem] --> B{What needs to move?}
    B -->|Whole grid by 90 degree turns| C[Whole-matrix rotation]
    B -->|Rows exchange with columns| D[Transpose]
    B -->|Mirror the grid| E[Flip]
    B -->|Selected square| F[Block rotation]
    B -->|Border cells by K positions| G[Ring shift]
    B -->|All cells by K positions in row-major order| H[Flattened circular shift]
    C --> I{Is extra space allowed?}
    I -->|Yes| J[Use a separate result matrix]
    I -->|No| K[Use an in-place method - Chapter 02]
```

Read the problem statement, not just its title. A question asking you to shift a grid by `k` positions is different from turning the grid by `k × 90°`.

### Interview example: determine whether one matrix is a rotation of another

Given two square matrices `matrix` and `target`, decide whether `target` matches any of the four orientations of `matrix` (0°, 90°, 180°, 270°). For example:

```text
matrix         target
1  0           0  1
1  1           1  1
```

The target is the **90° anticlockwise** rotation of the input. Therefore the answer is `true`.

One beginner-friendly approach is to compare the original, rotate it clockwise, compare again, and repeat until all four orientations have been checked. Reuse the extra-space rotation function from Section 5.

```javascript
// Requires rotate90Clockwise() from Section 5.
// Assumes equally sized square matrices with primitive values.
function findRotation(matrix, target) {
    const same = (a, b) => a.every((row, i) =>
        row.every((value, j) => value === b[i][j])
    );

    let current = matrix;
    for (let turn = 0; turn < 4; turn++) {
        if (same(current, target)) return true;
        if (turn < 3) current = rotate90Clockwise(current);
    }
    return false;
}
```

```cpp
// Requires rotate90Clockwise() from Section 5.
// Assumes equally sized square matrices.
bool findRotation(const vector<vector<int>>& matrix,
                  const vector<vector<int>>& target) {
    auto current = matrix;
    for (int turn = 0; turn < 4; turn++) {
        if (current == target) return true;
        if (turn < 3) current = rotate90Clockwise(current);
    }
    return false;
}
```

At most three rotations and four comparisons are needed. For an `n × n` matrix, the time and extra space are both O(n²); multiplying by a constant does not change Big-O. A more advanced approach can compare positions directly using the pull formulas without constructing each rotated matrix.

### Extra pattern: shift the entire grid by K positions

A flattened grid shift is not the same as shifting each row. Imagine joining all rows into one circular line.

```text
Original (2 × 3)          Shift right by 1
1  2  3                   6  1  2
4  5  6         ──►       3  4  5

Flat index:  0  1  2  3  4  5
Values:      1  2  3  4  5  6
                             └── wraps to index 0
```

For an old cell `(i,j)`, its flat index is `p = i*m+j`. The new flat index is `(p+k) % (n*m)`. Convert back to 2D by dividing by `m` for the row and taking the remainder for the column.

```javascript
function shiftGrid(matrix, k) {
    if (!matrix.length || !matrix[0].length) return [];
    const n = matrix.length, m = matrix[0].length;
    const total = n * m;
    k = ((k % total) + total) % total;
    const result = Array.from({length: n}, () => Array(m).fill(0));
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < m; j++) {
            const p = (i * m + j + k) % total;
            result[Math.floor(p / m)][p % m] = matrix[i][j];
        }
    }
    return result;
}
```

```cpp
#include <vector>
using namespace std;
vector<vector<int>> shiftGrid(const vector<vector<int>>& matrix, long long k) {
    if (matrix.empty() || matrix[0].empty()) return {};
    int n = matrix.size(), m = matrix[0].size();
    long long total = 1LL * n * m;
    k = ((k % total) + total) % total;
    vector<vector<int>> result(n, vector<int>(m));
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
            long long p = (1LL * i * m + j + k) % total;
            result[p / m][p % m] = matrix[i][j];
        }
    }
    return result;
}
```

Time and result space: O(n × m). Here `k` is an integer (safe integer in JavaScript). This is the pattern used for grid-shift questions such as LeetCode 1260.

### Interview extension: compare rotations without building them

If the question asks only whether one matrix can become another, we can use the pull approach to compare values directly. This avoids allocating rotated matrices. The following square-matrix solution assumes equally sized valid square inputs, like LeetCode 1886.

```javascript
function matchesAnyRotation(matrix, target) {
    const n = matrix.length;
    const sources = [
        (r,c) => matrix[r][c],
        (r,c) => matrix[n-1-c][r],
        (r,c) => matrix[n-1-r][n-1-c],
        (r,c) => matrix[c][n-1-r]
    ];
    return sources.some(get => target.every((row,r) =>
        row.every((value,c) => value === get(r,c))
    ));
}
```

At most four comparisons of the matrix are required, so time is O(n²) and extra working space is O(1). This is **not** an in-place rotation; it simply answers a different question without producing a rotated matrix.

## 16. Bonus: Rotate a Block or Border

This is an optional section for advanced practice. Do not worry about it until you understand whole-matrix rotation.

### 16.1 Rotate only a square block inside a matrix

Suppose we want to rotate only the middle 2 × 2 block clockwise.

```text
Before                         After

 1   2   3   4                 1   2   3   4
 5  [6   7]  8                 5  [10  6]  8
 9  [10 11] 12     ───►        9  [11  7] 12
13  14  15  16                13  14  15  16
```

The block begins at row `top = 1`, column `left = 1` and has side length `s = 2`.

Think of the selected block as its own little matrix. Inside the block, use the same old formula `(i, j) → (j, s - 1 - i)`. Then add the starting row and column to get positions in the full matrix.

```text
Read from:   (top + i, left + j)
Write to:    (top + j, left + s - 1 - i)
```

For example, value `6` has block coordinates `(0, 0)`. Its new block position is `(0, 1)`, so its full-matrix destination is `(1, 2)`.

**JavaScript** (assumes the given square block is valid and inside the matrix):

```javascript
function rotateBlock(matrix, top, left, s) {
    const result = matrix.map(row => [...row]);
    for (let i = 0; i < s; i++) {
        for (let j = 0; j < s; j++) {
            result[top + j][left + s - 1 - i] = matrix[top + i][left + j];
        }
    }
    return result;
}
```

**C++** (same valid-block assumption):

```cpp
#include <vector>
using namespace std;
vector<vector<int>> rotateBlock(const vector<vector<int>>& matrix, int top, int left, int s) {
    auto result = matrix;
    for (int i = 0; i < s; i++) {
        for (int j = 0; j < s; j++) {
            result[top + j][left + s - 1 - i] = matrix[top + i][left + j];
        }
    }
    return result;
}
```

The full copy preserves cells outside the block. Time and result space are O(n × m), including the copy; rotating the selected block itself takes O(s²) time.

### 16.2 Rotate a border by K positions

A border (or ring) contains the outer cells of a matrix. Imagine a line of elements going around the edges, like a circular train track.

```text
1  → 2  → 3
↑         ↓
4    5    6
↑         ↓
7  ← 8  ← 9
```

Read the ring in clockwise order: `[1, 2, 3, 6, 9, 8, 7, 4]`. To shift these values one step clockwise, move the value at position `p` to `(p + 1) % length`.

```text
Before       One clockwise border shift
1  2  3      4  1  2
4  5  6      7  5  3
7  8  9      8  9  6
```

Notice the center `5` does not move. This is not the same as a 90° turn.

Algorithm:

1. Collect the coordinates of the ring: top edge, right edge, bottom edge and left edge. Do not collect a corner twice.
2. Copy the original matrix so the other cells stay unchanged.
3. Move each ring element to its new coordinate using modulo.
4. If asked to rotate all layers, repeat for each inner ring. In this example, only complete rings with at least two rows and two columns are shifted.

**JavaScript solution for the outer border** (`k > 0` means clockwise movement):

```javascript
function rotateBorder(matrix, k) {
    if (!matrix.length || !matrix[0].length) return [];
    const n = matrix.length, m = matrix[0].length;
    const result = matrix.map(row => [...row]);
    if (n < 2 || m < 2) return result;

    const ring = [];
    for (let j = 0; j < m; j++) ring.push([0, j]);
    for (let i = 1; i < n; i++) ring.push([i, m - 1]);
    for (let j = m - 2; j >= 0; j--) ring.push([n - 1, j]);
    for (let i = n - 2; i > 0; i--) ring.push([i, 0]);

    const len = ring.length;
    k = ((k % len) + len) % len;
    for (let p = 0; p < len; p++) {
        const [i, j] = ring[p];
        const [r, c] = ring[(p + k) % len];
        result[r][c] = matrix[i][j];
    }
    return result;
}
```

**C++ solution** (same rules):

```cpp
#include <vector>
#include <utility>
using namespace std;
vector<vector<int>> rotateBorder(const vector<vector<int>>& matrix, int k) {
    if (matrix.empty() || matrix[0].empty()) return {};
    int n = matrix.size(), m = matrix[0].size();
    auto result = matrix;
    if (n < 2 || m < 2) return result;

    vector<pair<int, int>> ring;
    for (int j = 0; j < m; j++) ring.push_back({0, j});
    for (int i = 1; i < n; i++) ring.push_back({i, m - 1});
    for (int j = m - 2; j >= 0; j--) ring.push_back({n - 1, j});
    for (int i = n - 2; i > 0; i--) ring.push_back({i, 0});

    int len = ring.size();
    k = ((k % len) + len) % len;
    for (int p = 0; p < len; p++) {
        auto [i, j] = ring[p];
        auto [r, c] = ring[(p + k) % len];
        result[r][c] = matrix[i][j];
    }
    return result;
}
```

The border itself has `2n + 2m - 4` cells. The full copy uses O(n × m) time and space; the coordinate list uses O(n + m) extra working space. If a problem defines single-row or single-column borders differently, follow that definition instead.

### Ring rotation dry run — understand the modulo

Before using the formula, draw the ring indices on the grid. These labels represent positions in the clockwise coordinate list, not matrix values.

```text
Clockwise ring indices       Result after k = 1
┌────┬────┬────┐             ┌───┬───┬───┐
│ p0 │ p1 │ p2 │             │ 4 │ 1 │ 2 │
├────┼────┼────┤             ├───┼───┼───┤
│ p7 │ –  │ p3 │        ──►  │ 7 │ 5 │ 3 │
├────┼────┼────┤             ├───┼───┼───┤
│ p6 │ p5 │ p4 │             │ 8 │ 9 │ 6 │
└────┴────┴────┘             └───┴───┴───┘
```

The center is not part of this ring. Each outer value advances one position; the value at `p7` wraps to `p0`.


For the outer ring of the `3 × 3` example, the coordinate list is:

| Ring index `p` | Matrix coordinate | Value | New ring index for `k = 1` |
|---:|---|---:|---:|
| 0 | (0,0) | 1 | 1 |
| 1 | (0,1) | 2 | 2 |
| 2 | (0,2) | 3 | 3 |
| 3 | (1,2) | 6 | 4 |
| 4 | (2,2) | 9 | 5 |
| 5 | (2,1) | 8 | 6 |
| 6 | (2,0) | 7 | 7 |
| 7 | (1,0) | 4 | 0 |

The last value wraps around to ring position 0 because `(7 + 1) % 8 = 0`. This is a circular shift of an ordered list of cells, not the formula for a 90° whole-matrix rotation.

For anticlockwise movement, use a negative `k` in this implementation. The normalization converts it to the equivalent clockwise shift.

<details>
<summary>Quick question: Why must we avoid adding the corners twice?</summary>

If the same coordinate appears twice in the ring, it may be assigned twice and the rotation will not represent a proper circular shift. Each coordinate must appear exactly once.

</details>

### 16.3 Rotate all layers (not just the outer border)

A 4 × 4 matrix has two complete rings. Think of them as two separate circular tracks. Each ring has its own length, so we normalize `k` separately for each one.

```text
Original values          Layer numbers           After k = 1 CW
 1  2  3  4              0  0  0  0               5  1  2  3
 5  6  7  8              0  1  1  0               9 10  6  4
 9 10 11 12              0  1  1  0              13 11  7  8
13 14 15 16              0  0  0  0              14 15 16 12

Outer length = 12; inner length = 4.
```

Use four boundaries: `top`, `bottom`, `left`, `right`. Collect the current ring in clockwise order, write its shifted values into a copy, then move all boundaries one cell inward. We stop when there are fewer than two rows or columns. Remaining center cells stay unchanged under this convention.

```javascript
function rotateLayers(matrix, k) {
    if (!matrix.length || !matrix[0].length) return [];
    const n = matrix.length, m = matrix[0].length;
    const result = matrix.map(row => [...row]);
    let top = 0, bottom = n-1, left = 0, right = m-1;
    while (top < bottom && left < right) {
        const ring = [];
        for (let j = left; j <= right; j++) ring.push([top,j]);
        for (let i = top+1; i <= bottom; i++) ring.push([i,right]);
        for (let j = right-1; j >= left; j--) ring.push([bottom,j]);
        for (let i = bottom-1; i > top; i--) ring.push([i,left]);
        const len = ring.length;
        const shift = ((k % len) + len) % len;
        for (let p = 0; p < len; p++) {
            const [i,j] = ring[p];
            const [r,c] = ring[(p+shift)%len];
            result[r][c] = matrix[i][j];
        }
        top++; bottom--; left++; right--;
    }
    return result;
}
```

```cpp
#include <vector>
#include <utility>
using namespace std;
vector<vector<int>> rotateLayers(const vector<vector<int>>& matrix, long long k) {
    if (matrix.empty() || matrix[0].empty()) return {};
    auto result = matrix;
    int top = 0, bottom = static_cast<int>(matrix.size())-1;
    int left = 0, right = static_cast<int>(matrix[0].size())-1;
    while (top < bottom && left < right) {
        vector<pair<int,int>> ring;
        for (int j = left; j <= right; j++) ring.push_back({top,j});
        for (int i = top+1; i <= bottom; i++) ring.push_back({i,right});
        for (int j = right-1; j >= left; j--) ring.push_back({bottom,j});
        for (int i = bottom-1; i > top; i--) ring.push_back({i,left});
        long long len = ring.size();
        long long shift = ((k % len) + len) % len;
        for (long long p = 0; p < len; p++) {
            auto [i,j] = ring[p];
            auto [r,c] = ring[(p+shift)%len];
            result[r][c] = matrix[i][j];
        }
        top++; bottom--; left++; right--;
    }
    return result;
}
```

**Direction:** Positive `k` moves clockwise in this implementation. For a problem that asks for anticlockwise movement (for example, LeetCode 1914), pass `-k` for nonnegative `k`. Time is O(n × m) including the copy; output storage is O(n × m), and the largest temporary ring has O(n+m) coordinates. The square-block, outer-ring and all-ring algorithms are extra-space extensions, not Chapter 02's in-place methods.

<details>
<summary>Try it: What if a 3 × 5 matrix has an inner row of three cells?</summary>

Only its complete outer ring shifts with this convention. The remaining inner row is copied unchanged because it does not form a complete ring. If the problem explicitly defines a shift for a single row, handle that separately.

</details>

## 17. Real-World Examples

### Example 1: Image processing

An image is made of pixels. A grayscale pixel can be represented by a number between 0 and 255, where 0 is black and 255 is white. Rotating a picture by 90° means moving those pixel values into new positions.

```text
Image (2 × 3)        Rotated image (3 × 2)
  0  100  255          50    0
 50  150  200         150  100
                       200  255
```

The brightness values stay the same. Only their locations change.

### Example 2: Games

**Visualize a game piece as occupied cells.** A filled square means `1`; an empty square means `0`.

```text
Original piece       After 90° clockwise
┌───┬───┬───┐        ┌───┬───┬───┐
│ ■ │ · │ · │        │ ■ │ ■ │ ■ │
├───┼───┼───┤        ├───┼───┼───┤
│ ■ │ ■ │ ■ │   ──►  │ ■ │ ■ │ · │
├───┼───┼───┤        ├───┼───┼───┤
│ ■ │ ■ │ · │        │ · │ ■ │ · │
└───┴───┴───┘        └───┴───┴───┘
```

A game can use exactly the same index formula to rotate its piece before checking collisions.


In a puzzle game, a piece can be stored as a small matrix. A `1` represents a filled cell and a `0` an empty cell.

```text
Original piece       Rotated piece (90° CW)
1  0  0              1  1  1
1  1  1              1  1  0
1  1  0              0  1  0
```

The algorithm rotates every cell, including zeros. Game logic can separately check whether the piece fits on the board.

| Other application | Why rotate? |
|---|---|
| Computer vision | Correct the orientation of a photo or scan |
| Machine learning | Create rotated training images when labels remain valid |
| Robotics | Turn a grid-based map to match a new orientation |
| Document scanning | Correct pages that were scanned sideways |
| Data visualization | Reorient grid-based data when needed |

### Example 3: Machine learning — image augmentation

A computer vision model may need to recognize an object even when a camera is tilted. If the task's labels still make sense after a quarter turn, we can rotate the training images to create more varied examples.

```text
Original pixel grid      90° clockwise
0  0  1                  1  0  0
0  1  1          ───►    1  1  0
1  1  1                  1  1  1
```

For tasks such as object detection, bounding boxes or masks also need the matching transformation. Some labels should not be rotated blindly: for example, rotating a handwritten `6` by 180° might produce something that looks like `9`.

### Example 4: Robotics — rotating a grid map

A simple map can be stored as a matrix: `0` means free space, `1` means an obstacle, and `R` marks the robot.

```text
Original map            90° clockwise
0  1  0                 R  0  0
0  0  0        ───►     0  0  1
R  0  1                 1  0  0
```

The grid's orientation changes, but obstacles and the robot remain in corresponding positions. If the robot also tracks heading, that heading must be updated separately.

---

# Part D — Exam and Interview Preparation

## 18. Time and Space Complexity

### Time complexity: O(n × m)

We have `n` rows and `m` columns. The outer loop runs `n` times. The inner loop runs `m` times for each row.

```text
2 × 3 matrix:  6 element visits
3 × 3 matrix:  9 element visits
4 × 4 matrix: 16 element visits
6 × 6 matrix: 36 element visits
```

Every visit calculates two indices and stores one value. Those are constant-time operations. Total time is therefore O(n × m), or O(n²) for a square matrix.

### Space complexity: O(n × m)

We create a result matrix with the same total number of cells as the input. That is O(n × m) additional storage, or O(n²) for a square matrix.

| Case | Time | Additional result storage |
|---|---|---|
| 90°, 180° or 270° | O(n × m) | O(n × m) |
| 360° without copying | O(1) | O(1) |
| 360° with an independent copy | O(n × m) | O(n × m) |

**Interview tip:** Some interviewers do not count the returned output as auxiliary space. If they exclude it, our standard whole-matrix rotation needs only O(1) working space beyond that output. Always say which convention you are using.

For a normal problem that requires the full rotated matrix, we cannot generally improve the time below O(n × m): we must produce all the elements. We can improve the extra storage in certain in-place problems, which is the focus of Chapter 02.

## 19. Common Mistakes and How to Fix Them

### Mistake 1: Forgetting -1

```cpp
// Wrong: index n is not valid.
result[j][n - i] = matrix[i][j];
// Correct:
result[j][n - 1 - i] = matrix[i][j];
```

With `n = 3` and `i = 0`, the wrong formula produces index `3`. Valid indices are `0, 1, 2`.

### Mistake 2: Using the wrong result size

```cpp
// Wrong for 90 degrees on a non-square matrix:
vector<vector<int>> result(n, vector<int>(m));
// Correct:
vector<vector<int>> result(m, vector<int>(n));
```

### Mistake 3: Using the wrong dimension

For clockwise rotation, reverse the original row `i` using `n`, not `m`. For anticlockwise rotation, reverse the original column `j` using `m`, not `n`.

### Mistake 4: Accidentally sharing JavaScript rows

```javascript
// Wrong: every row points to the same inner array.
const result = new Array(m).fill(new Array(n).fill(0));
```

Changing one cell may change the same column in every row.

```text
Row 0 ─┐
Row 1 ─┼──► Same array [0, 0, 0]
Row 2 ─┘
```

```javascript
// Correct: make a new array for every row.
const result = Array.from({ length: m }, () => new Array(n).fill(0));
```

### Mistake 5: Directly overwriting the input

Read from `matrix`, write to `result`. Do not use the same matrix on both sides for this approach.

### Mistake 6: Confusing transpose with rotation

`result[j][i] = matrix[i][j]` only transposes the matrix. For a quarter turn, one of the indices must also be reversed.

### How to debug your code

1. Check the number of input and output rows and columns.
2. Print `i`, `j`, `newRow`, and `newCol` before each assignment.
3. Check whether each destination is inside the output.
4. Check where the four corners go.
5. Test a `2 × 3` matrix, not just a square matrix.
6. Verify that the original values remain unchanged.

### Mistake 7: Using the result dimensions in the source loops

```cpp
// Wrong for a 90° push rotation of a rectangular matrix:
for (int i = 0; i < m; i++) {
    for (int j = 0; j < n; j++) {
        result[j][n - 1 - i] = matrix[i][j];
    }
}
```

For the push approach, `i` must stay below `n`, and `j` below `m`. Only a pull approach loops over the output dimensions.

### Mistake 8: Returning a new matrix when the platform expects input mutation

Some problem signatures ask you to modify `matrix` instead of returning a new array. If extra space is allowed, you may assign the completed result back to the input, e.g. `matrix = rotate90Clockwise(matrix);` in C++. That changes the input but still uses extra space. In JavaScript, reassigning a local parameter does not change the caller's array; replacing its rows would be necessary. Neither method meets an explicit O(1) auxiliary-space requirement.

### Mistake 9: Treating a negative remainder as a valid index

In C++ and JavaScript, `-1 % 4` is `-1`, not `3`. Use `((k % 4) + 4) % 4` to normalize turns, and the same pattern with the ring length for ring shifts. Do not take a remainder with zero as the divisor.

### Mistake 10: Assuming a zero value means the cell is not filled

An input may contain legitimate zeros. In dry runs, use a dot to show an unfilled position. In the real algorithm, every result cell is assigned once, so no special zero-check is required.

## 20. Edge Cases and Testing

An edge case is an input that is different from the usual example and may reveal a mistake in your code.

| Input | Expected 90° CW output |
|---|---|
| `[]` | `[]` |
| `[[]]` | `[]` (our empty-input convention) |
| `[[5]]` | `[[5]]` |
| `[[1,2,3]]` | `[[1],[2],[3]]` |
| `[[1],[2],[3]]` | `[[3,2,1]]` |
| `[[1,2],[3,4]]` | `[[3,1],[4,2]]` |
| `[[1,2,3],[4,5,6]]` | `[[4,1],[5,2],[6,3]]` |
| `[[1,1],[2,2]]` | `[[2,1],[2,1]]` |
| `[[-1,0],[-3,4]]` | `[[-3,-1],[4,0]]` |

### 20.1 Visual edge cases — test all three main angles

An edge case is not necessarily an error. It is a valid input near a boundary of the problem's constraints. These cases help you confirm that the same formula works without unnecessary special-case logic.

**Case 1: Empty matrix or zero columns**

```text
[]       → []
[[], []] → []  (chapter convention)
```

Check `matrix.empty()` before reading `matrix[0]` in C++, or `matrix.length === 0` in JavaScript. A valid zero-column input returns `[]` under the convention of these notes. If a problem represents empty shapes separately, follow that problem's contract.

**Case 2: Single element (1 × 1)**

```text
┌───┐          ┌───┐
│ 5 │   ──►   │ 5 │  all angles
└───┘          └───┘
```

Every formula maps `(0,0)` to `(0,0)`. There is nothing special to do.

**Case 3: Single row (1 × 4)**

```text
Original         90° CW    90° ACW    180°
1  2  3  4       1         4          4  3  2  1
                 2         3
                 3         2
                 4         1
```

CW preserves the original row order from top to bottom. ACW reverses it. The size becomes `4 × 1`.

**Case 4: Single column (4 × 1)**

```text
Original         90° CW       90° ACW       180°
1                4  3  2  1   1  2  3  4    4
2                                            3
3                                            2
4                                            1
```

Here `m = 1`. The size after a quarter turn is `1 × 4`.

**Case 5: Odd vs even square**

```text
Odd (3 × 3)          90° CW           Even (2 × 2)    90° CW
1  2  3             7  4  1           1  2            3  1
4 [5] 6     ──►     8 [5] 2           3  4    ──►    4  2
7  8  9             9  6  3
```

An odd square has a single center cell, which stays at the same index after every quarter turn. An even square has no single center cell; its four central positions rotate. For 180°, a rectangular matrix has a fixed center cell only if both dimensions are odd.

**Case 6: Repeated values, zeros, negatives and identical elements**

```text
Original             90° CW            90° ACW          180°
 0  -2  -2           5   0             -2   0           0   5   5
 5   5   0           5  -2             -2   5          -2  -2   0
                     0  -2              0   5
```

We never use the value to decide the destination. A real zero is not an unfilled-cell marker. If every value is equal, the rotation may look unchanged, but its dimensions can still change.

**Case 7: Highly rectangular input**

A `2 × 100` matrix becomes `100 × 2` after a quarter turn. Test a tall `100 × 2` matrix too. This catches swapped dimensions and formulas that accidentally use `m` to reverse a row index.

**Case 8: Full turns, negative angles and very large K**

| Input | Expected behavior |
|---|---|
| `0°` or `360°` | Original orientation; return a copy if required |
| `-90°` | 90° anticlockwise |
| `-270°` | 90° clockwise |
| `-360°` | Original orientation |
| `810°` | 90° clockwise |
| `k = 1,000,000,003` quarter turns | 270° clockwise |
| `45°` or `100°` | Reject in this chapter's algorithm |

**Case 9: Invalid input (different from an edge case)**

A ragged array, a non-integer turn count, or an invalid angle should be rejected when the API requires validation. A valid dense rectangular input is assumed by the basic algorithms. See the validation wrapper in Section 13. A square block must also fit within the input; the sample `rotateBlock` assumes valid `top`, `left`, and positive `s`. For an API, check `top >= 0`, `left >= 0`, `s > 0`, `s <= n-top` and `s <= m-left`, after validating the starting indices.

### 20.2 Complete test table for all rotation directions

Each output is computed independently from the original input, not from the previous result.

| Input | 90° CW | 90° ACW | 180° |
|---|---|---|---|
| `[]` | `[]` | `[]` | `[]` |
| `[[],[]]` | `[]` | `[]` | `[]` |
| `[[9]]` | `[[9]]` | `[[9]]` | `[[9]]` |
| `[[1,2,3]]` | `[[1],[2],[3]]` | `[[3],[2],[1]]` | `[[3,2,1]]` |
| `[[1],[2],[3]]` | `[[3,2,1]]` | `[[1,2,3]]` | `[[3],[2],[1]]` |
| `[[1,2],[3,4]]` | `[[3,1],[4,2]]` | `[[2,4],[1,3]]` | `[[4,3],[2,1]]` |
| `[[1,2,3],[4,5,6]]` | `[[4,1],[5,2],[6,3]]` | `[[3,6],[2,5],[1,4]]` | `[[6,5,4],[3,2,1]]` |
| `[[1,1],[2,2]]` | `[[2,1],[2,1]]` | `[[1,2],[1,2]]` | `[[2,2],[1,1]]` |
| `[[-1,0],[-3,4]]` | `[[-3,-1],[4,0]]` | `[[0,4],[-1,-3]]` | `[[4,-3],[0,-1]]` |

### 20.3 Verify properties, not just example answers

Also check these useful rules:

- Four clockwise turns return the original matrix.
- One clockwise turn followed by one anticlockwise turn returns the original matrix.
- Two 90° clockwise turns give the same answer as one 180° turn.
- No elements disappear and no extra elements appear.

Use the following test after copying the universal JavaScript function from Section 13:

```javascript
const input = [[1, 2, 3], [4, 5, 6]];
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
console.assert(same(rotateMatrix(input, 90), [[4,1],[5,2],[6,3]]));
console.assert(same(rotateMatrix(input, -90), [[3,6],[2,5],[1,4]]));
console.assert(same(rotateMatrix(rotateMatrix(input, 90), -90), input));
console.assert(same(rotateMatrix(input, 720), input));
console.assert(same(input, [[1,2,3],[4,5,6]])); // Input unchanged
```

### 20.4 Runnable tests in JavaScript and C++

Copy these test programs after the corresponding `rotateMatrix` and `rotateChecked` functions from Section 13. The tests cover expected outputs, shape changes, round trips, invalid inputs and preservation of the original matrix.

```javascript
// Node.js: add these tests after the two function definitions.
const assert = require("node:assert/strict");
{
    const cases = [
        [[], []],
        [[[], []], []],
        [[[5]], [[5]]],
        [[[1,2,3]], [[1],[2],[3]]],
        [[[1],[2],[3]], [[3,2,1]]],
        [[[1,2],[3,4]], [[3,1],[4,2]]],
        [[[1,2,3],[4,5,6]], [[4,1],[5,2],[6,3]]],
        [[[1,1],[2,2]], [[2,1],[2,1]]],
        [[[-1,0],[-3,4]], [[-3,-1],[4,0]]]
    ];
    for (const [input, expected] of cases) {
        const before = input.map(row => [...row]);
        assert.deepEqual(rotateMatrix(input,90), expected);
        assert.deepEqual(input,before);
        if (input.length && input[0].length) {
            assert.deepEqual(rotateMatrix(rotateMatrix(input,90),-90),input);
            let current = input;
            for (let t=0; t<4; t++) current = rotateMatrix(current,90);
            assert.deepEqual(current,input);
            assert.deepEqual(rotateMatrix(rotateMatrix(input,90),90),rotateMatrix(input,180));
        }
    }
    const a = [[1,2,3],[4,5,6]];
    assert.deepEqual(rotateMatrix(a,-90),[[3,6],[2,5],[1,4]]);
    assert.deepEqual(rotateMatrix(a,180),[[6,5,4],[3,2,1]]);
    assert.deepEqual(rotateMatrix(a,810),rotateMatrix(a,90));
    const copy = rotateMatrix(a,360);
    copy[0][0] = 99;
    assert.equal(a[0][0],1);
    assert.throws(() => rotateChecked([[1,2],[3]],90));
    assert.throws(() => rotateMatrix(a,45));
    console.log("All rotation tests passed!");
}
```

```cpp
// C++17: add after rotateMatrix() and rotateChecked().
#include <cassert>
#include <iostream>
#include <utility>
int main() {
    using M = vector<vector<int>>;
    vector<pair<M,M>> cases = {
        {{}, {}},
        {{{},{}}, {}},
        {{{5}}, {{5}}},
        {{{1,2,3}}, {{1},{2},{3}}},
        {{{1},{2},{3}}, {{3,2,1}}},
        {{{1,2},{3,4}}, {{3,1},{4,2}}},
        {{{1,2,3},{4,5,6}}, {{4,1},{5,2},{6,3}}},
        {{{1,1},{2,2}}, {{2,1},{2,1}}},
        {{{-1,0},{-3,4}}, {{-3,-1},{4,0}}}
    };
    for (const auto& [input,expected] : cases) {
        auto before = input;
        assert(rotateMatrix(input,90) == expected);
        assert(input == before);
        if (!input.empty() && !input[0].empty()) {
            assert(rotateMatrix(rotateMatrix(input,90),-90) == input);
            auto current = input;
            for (int t=0; t<4; t++) current = rotateMatrix(current,90);
            assert(current == input);
            assert(rotateMatrix(rotateMatrix(input,90),90) == rotateMatrix(input,180));
        }
    }
    M a = {{1,2,3},{4,5,6}};
    assert((rotateMatrix(a,-90) == M{{3,6},{2,5},{1,4}}));
    assert((rotateMatrix(a,180) == M{{6,5,4},{3,2,1}}));
    assert(rotateMatrix(a,810) == rotateMatrix(a,90));
    auto copy = rotateMatrix(a,360);
    copy[0][0] = 99;
    assert(a[0][0] == 1);
    bool rejected = false;
    try { rotateChecked({{1,2},{3}},90); }
    catch (const invalid_argument&) { rejected = true; }
    assert(rejected);
    rejected = false;
    try { rotateMatrix(a,45); }
    catch (const invalid_argument&) { rejected = true; }
    assert(rejected);
    cout << "All rotation tests passed!\n";
}
```

> When debugging repeated values, test again with unique numbers. Otherwise two wrongly exchanged equal values may hide an indexing bug. A round-trip check is useful but cannot replace known expected outputs — even an incorrect identity algorithm could pass some round-trip tests.

## 21. How to Explain the Solution

### In a coding interview

Start with the idea, not the code. You can explain the extra-space approach like this:

> Directly moving elements inside the original matrix may overwrite values that have not been processed yet. To avoid that, I will create a separate result matrix. For a 90-degree clockwise rotation, each element at `(i, j)` moves to `(j, n - 1 - i)`. I will visit every element once and store it at its new position. The solution takes O(n × m) time and O(n × m) space for the result.

Then write the code, dry-run a small rectangular example, and discuss complexity. If the interviewer asks for an in-place solution, explain that this initial solution does not meet that constraint and needs a different approach.

### In a college exam

For a 5-mark answer on rotation using extra space, write:

**Definition:** Matrix rotation changes the positions of elements according to a given angle and direction.

**Need for extra space:** A separate output matrix prevents overwriting unprocessed elements of the original matrix.

**Algorithm for 90° clockwise rotation:**

1. Find `n` rows and `m` columns.
2. Create an `m × n` result matrix.
3. For each `i` from 0 to n-1 and `j` from 0 to m-1, assign `result[j][n-1-i] = matrix[i][j]`.
4. Return the result.

**Example:**

```text
1  2       3  1
3  4  ──►  4  2
```

**Complexity:** O(n × m) time and O(n × m) additional result storage.

For a longer exam question, also write the complete code and a short dry run. The exact marks depend on the exam's marking scheme.

### Ready-to-revise exam questions

| Question type | What to include |
|---|---|
| Define matrix rotation (2 marks) | A short definition and one tiny example. |
| Why is extra space used? | Explain overwriting with `1` replacing `3` and how the result matrix protects it. |
| Write the algorithm for a 90° rotation | State dimensions, nested loops, correct formula and complexity. |
| Compare 90° and 180° rotation | Compare whether indices swap and whether dimensions change. |
| Explain with a dry run | Draw a 2 × 3 example and show source and destination indices. |

These are study suggestions, not a guaranteed university marking scheme.

## 22. Important Interview Questions

| Question | Short answer |
|---|---|
| Why create another matrix? | To prevent overwriting unprocessed input values. |
| Is extra space necessary? | Not always. Square matrices can be rotated in-place. |
| Why does a quarter turn swap dimensions? | Rows become columns and columns become rows. |
| Why do we use `n - 1 - i`? | It reverses a zero-based row index. |
| Can repeated values be rotated? | Yes. Rotation depends on positions, not values. |
| What happens to the center of an odd square? | It stays in the same position. |
| Is transpose the same as rotation? | No. A quarter turn also reverses an index. |
| Is 270° CW different from 90° ACW? | No, their final orientations are the same. |
| What if K is very large? | Reduce K modulo 4 for quarter turns. |
| What if only one rotated cell is requested? | Use a pull formula; O(1) time and space for a valid position. |
| What if the input must stay unchanged? | Return a separate result matrix. |
| Can we rotate rectangular matrices? | Yes. For quarter turns allocate m × n. |
| Why is the solution correct? | Every source position maps to a unique valid result position. |
| Can we do it faster? | Not generally if all n × m result cells must be produced. |
| Does this solve LeetCode 48's full requirement? | No. That problem explicitly requires in-place rotation. |

### Additional interview follow-ups

| Question | Short answer |
|---|---|
| Does assigning `matrix = result` make an algorithm in-place? | No. The full result was still allocated. |
| What if the rotation angle is not a multiple of 90°? | Arbitrary-angle image rotation needs a coordinate transform and resampling; not these simple formulas. |
| What if a row is shorter than the others? | It is ragged input; reject it or follow a separately defined padding rule. |
| Can a rectangle be rotated by 180° in-place? | Yes, paired swaps can preserve the same shape. Chapter 02 covers in-place techniques. |
| Can we use a square in-place algorithm directly for rectangular 90° rotation? | No. The output shape changes. A flat-buffer permutation is a different storage problem. |
| What if we need to rotate many times by different angles? | Add their normalized angles modulo 360, then perform one effective turn if no intermediate results are needed. |
| Can we compare two matrices without constructing a rotated result? | Yes. Compare each target cell against the inverse source mapping for each angle. |
| Are the four orientations always visibly different? | No. Symmetric matrices can have identical values after different rotations. |
| Can the result store strings or pixels? | Yes, index mapping is independent of the value type; use suitable element types. |

---

# Part E — Practise and Test Yourself

## 23. Practice Roadmap

Do not rush to harder problems. First become comfortable drawing the new matrix and explaining the formula.

### Level 1 — Beginner

- [ ] Rotate a 2 × 2 square matrix clockwise.
- [ ] Rotate a 3 × 3 matrix clockwise and anticlockwise.
- [ ] Rotate a matrix by 180°.
- [ ] Dry-run a 2 × 3 and a 4 × 2 matrix.

### Level 2 — Intermediate

- [ ] Implement all angles in C++ and JavaScript.
- [ ] Rotate a matrix K times without repeating the rotation unnecessarily.
- [ ] Write the pull version of each formula.
- [ ] Create a single function that handles positive and negative multiples of 90°.

### Level 3 — Interview practice

| Problem | What to practise |
|---|---|
| [867. Transpose Matrix](https://leetcode.com/problems/transpose-matrix/) | Swap row and column indices |
| [832. Flipping an Image](https://leetcode.com/problems/flipping-an-image/) | Reverse rows horizontally, then invert binary values |
| [1886. Determine Whether Matrix Can Be Obtained By Rotation](https://leetcode.com/problems/determine-whether-matrix-can-be-obtained-by-rotation/) | Compare the four possible orientations |
| [1260. Shift 2D Grid](https://leetcode.com/problems/shift-2d-grid/) | Circular shift across the entire row-major grid, not quarter turns |

### Level 4 — Advanced / next chapters

- [ ] Rotate a selected square block without changing the rest.
- [ ] Rotate the outer border by K positions, then try all complete rings.
- [ ] [1914. Cyclically Rotating a Grid](https://leetcode.com/problems/cyclically-rotating-a-grid/) — layer rotation; follow its required direction.
- [ ] [48. Rotate Image](https://leetcode.com/problems/rotate-image/) — save the final in-place solution for Chapter 02.

### Mini project — build a matrix rotation playground

After you finish the core algorithms, try writing a small console program that accepts a rectangular matrix and a rotation angle. The program should display the original matrix, its dimensions, the rotated matrix and its new dimensions. You can reuse `rotateMatrix` from Section 13 and `console.table` from Section 14.

Start with hardcoded inputs. Once it works, add user input and validation. Do not start with a complicated user interface; focus on getting the algorithm right.

## 24. Predict the Output

Try these questions on paper before looking at the answers. Each answer can be expanded on GitHub.

### Challenge 1: 90° clockwise

```text
1  2
3  4
```

<details>
<summary>Show answer</summary>

```text
3  1
4  2
```

The first row becomes the last column.
</details>

### Challenge 2: 90° anticlockwise

```text
1  2  3
4  5  6
```

<details>
<summary>Show answer</summary>

```text
3  6
2  5
1  4
```

The first column becomes the last row. The new size is 3 × 2.
</details>

### Challenge 3: 180° with duplicates and negatives

```text
 1  -2  1
 0   5  0
```

<details>
<summary>Show answer</summary>

```text
0   5   0
1  -2   1
```

Reverse both indices. Duplicate and negative values do not affect the formula.
</details>

### Challenge 4: Rotate K = 23 times clockwise

Use the matrix `[[1,2],[3,4]]`.

<details>
<summary>Show answer</summary>

`23 % 4 = 3`, so perform 270° clockwise (90° anticlockwise).

```text
2  4
1  3
```

</details>

### Challenge 5: Find a destination without rotating the whole matrix

A 4 × 6 matrix is rotated clockwise. Where does the element at `(2, 5)` move?

<details>
<summary>Show answer</summary>

`(j, n - 1 - i) = (5, 4 - 1 - 2) = (5, 1)`. The result size is 6 × 4.
</details>

### Challenge 6: Shift the outer ring two steps clockwise

```text
1  2  3
4  5  6
7  8  9
```

<details>
<summary>Show answer</summary>

```text
7  4  1
8  5  2
9  6  3
```

For this particular 3 × 3 example, two perimeter steps match a 90° clockwise turn. That is not generally true for every matrix or every ring.
</details>

### Challenge 7: Single row with a negative angle

Rotate `[[10,20,30,40]]` by `-90°`.

<details>
<summary>Show answer</summary>

```text
40
30
20
10
```

The result size is 4 × 1. Negative 90° means anticlockwise.
</details>

### Challenge 8: Multiple layers

Rotate all complete layers of a 4 × 4 grid containing the numbers 1 to 16 in row-major order, one step anticlockwise.

<details>
<summary>Show answer</summary>

```text
 2  3  4  8
 1  7 11 12
 5  6 10 16
 9 13 14 15
```

Each ring moves one position in reverse order relative to the clockwise coordinate list. The ring lengths are 12 and 4.
</details>

### Challenge 9: Rotation or a shift?

A 2 × 3 matrix contains `1 2 3` on the first row and `4 5 6` on the second. Move all cells one position right in row-major order. Is the result the same as a 90° turn?

<details>
<summary>Show answer</summary>

No. The shifted result is `[[6,1,2],[3,4,5]]`, still 2 × 3. The clockwise quarter turn is `[[4,1],[5,2],[6,3]]`, which is 3 × 2.
</details>

## 25. Find and Fix the Bug

### Bug 1

```cpp
result[j][n - i] = matrix[i][j];
```

<details><summary>Show fix</summary>

Use `n - 1 - i`. The old expression accesses an invalid index when `i = 0`.
</details>

### Bug 2

```cpp
// 90-degree clockwise rotation of a rectangular matrix
vector<vector<int>> result(n, vector<int>(m));
```

<details><summary>Show fix</summary>

Allocate `vector<vector<int>> result(m, vector<int>(n));`.
</details>

### Bug 3

```cpp
// Intended: 90 degrees clockwise
result[m - 1 - j][i] = matrix[i][j];
```

<details><summary>Show fix</summary>

This is anticlockwise. Use `result[j][n - 1 - i] = matrix[i][j];`.
</details>

### Bug 4

```javascript
const result = Array(m).fill(Array(n).fill(0));
```

<details><summary>Show fix</summary>

Each row refers to the same inner array. Use `Array.from({ length: m }, () => Array(n).fill(0))`.
</details>

### Bug 5

```cpp
matrix[j][n - 1 - i] = matrix[i][j];
```

<details><summary>Show fix</summary>

Direct assignments may destroy unprocessed values. Write into a separately allocated `result` matrix instead.
</details>

### Bug 6

```cpp
// Intended: rotate K times clockwise, K >= 0
for (int t = 0; t < k; t++) {
    matrix = rotate90Clockwise(matrix);
}
```

<details><summary>Show fix</summary>

This may produce the correct values but wastes time for large `k`. Reduce `k %= 4` first, or directly call the universal rotation function with the normalized angle.
</details>

### Bug 7 — Wrong loop dimensions

```cpp
// Push approach, input is n × m
for (int i=0; i<m; i++)
    for (int j=0; j<n; j++)
        result[j][n-1-i] = matrix[i][j];
```

<details><summary>Show fix</summary>

The outer loop must use `i < n` and the inner loop `j < m`. The input, not the result, is being traversed.
</details>

### Bug 8 — Reference instead of a copy

```javascript
const result = [...matrix];
result[0][0] = 100;
```

<details><summary>Show fix</summary>

The inner rows are still shared. Create independent rows using `matrix.map(row => [...row])` for a copy, or allocate fresh result rows if the shape changes.
</details>

### Bug 9 — Negative rotation count

```javascript
let turns = -1 % 4;
```

<details><summary>Show fix</summary>

Use `((-1 % 4) + 4) % 4`, which is `3`. This corresponds to 270° clockwise.
</details>

## 26. Chapter Mastery Test

Try answering without referring to the notes. Give yourself one point for each correct answer.

1. What is matrix rotation?
2. Why can direct assignment inside the original matrix cause data loss?
3. What are the dimensions after rotating a 3 × 5 matrix 90° clockwise?
4. Derive the clockwise formula using row and column movement.
5. Derive the anticlockwise formula.
6. Write the formula for 180° rotation.
7. What happens after 101 clockwise quarter turns?
8. In a 3 × 5 matrix, where does `(1, 4)` go after a clockwise turn?
9. In the same matrix `[[1,2,3,4,5],[6,7,8,9,10],[11,12,13,14,15]]`, what value appears at result `(0,0)` after clockwise rotation?
10. Write a clockwise rotation function using extra space.
11. Write a function that accepts positive and negative angles.
12. How can you check if one square matrix is a rotation of another?
13. What changes in the formula if only a selected square block is rotated?
14. Why cannot two different source positions map to the same destination?
15. Why does `result[j][m-1-i]` fail for a 2 × 4 matrix?
16. How is a ring shift different from a whole-matrix rotation?

<details>
<summary>Show answer key</summary>

1. Changing element positions by turning the grid.
2. A value may be replaced before it is read.
3. 5 × 3.
4. New row = j; new column = n-1-i.
5. New row = m-1-j; new column = i.
6. `(n-1-i, m-1-j)`.
7. 101 % 4 = 1; 90° clockwise.
8. `(4,1)`.
9. `11`, from original `(2,0)`.
10. See Section 5: correct dimensions, loops, formula and return value.
11. See Section 13: normalize the angle, choose the correct formula, and reject angles that are not multiples of 90°.
12. Compare against the four possible orientations; O(n²) time for a square matrix. With pull formulas, comparison can avoid building extra matrices.
13. Rotate local block coordinates, then add its starting row and column; preserve other cells.
14. Working backwards from a destination gives one unique original coordinate.
15. The result has only two columns, but m-1-i can be 3 or 2. Reverse the row using n instead.
16. A ring shift moves values along a perimeter. A whole-matrix rotation changes the positions of all cells according to the turn angle.

</details>

| Score | Next step |
|---:|---|
| 0–6 | Read Parts A and B again and draw the movements. |
| 7–11 | Practise rectangular matrices and dry runs. |
| 12–14 | Work on debugging and advanced patterns. |
| 15–16 | Try Chapter 02 and harder variations. |

### Bonus monster-level assessment

These are optional after completing the main 16-question test. Try to solve each without looking at the answer.

1. Write a pull-based clockwise function for a rectangular matrix.
2. Explain how to handle a matrix with zero columns safely.
3. Predict a 90° clockwise rotation of a 1 × 5 matrix.
4. Find a direct formula for a right shift across the entire grid by K positions.
5. Explain why a 4 × 4 grid's inner and outer rings need separate modulo operations.
6. Design five tests that would catch the most common rotation bugs.
7. Explain why a result that contains the same values is not sufficient evidence that it is correctly rotated.
8. Explain why using an extra matrix and copying it back still violates an in-place restriction.

<details>
<summary>Show bonus answer guide</summary>

1. Allocate `m × n`; loop over result rows `r` and columns `c`, reading `matrix[n-1-c][r]`.
2. Check the outer array before accessing row 0; if the first row is empty and the matrix is valid, return `[]` under our convention.
3. The row becomes a single column in the same order, of size `5 × 1`.
4. Calculate `p = (i*m+j+k) % (n*m)` after normalizing `k`, then use `(p/m, p%m)` with integer division.
5. Their lengths are 12 and 4, so the same K can have different remainders.
6. Empty, single row, single column, non-square matrix, and one with zeros/duplicates/negatives are good starting tests; also test directions and normalization.
7. A transpose, flip, or arbitrary permutation may preserve the same values but put them in the wrong positions.
8. The extra full-size allocation still occurred, regardless of where the final values are stored.

</details>

## 27. Final Cheat Sheet

Let `n` be the original number of rows, `m` the original number of columns, and `(i,j)` the original position.

| Operation | New row | New column | Result size |
|---|---|---|---|
| 90° clockwise | j | n-1-i | m × n |
| 90° anticlockwise | m-1-j | i | m × n |
| 180° | n-1-i | m-1-j | n × m |
| 270° clockwise | m-1-j | i | m × n |
| 270° anticlockwise | j | n-1-i | m × n |
| 0° / 360° | i | j | n × m |
| Transpose | j | i | m × n |
| Left-right flip | i | m-1-j | n × m |
| Top-bottom flip | n-1-i | j | n × m |

### The three most important lines

**Quick visual revision:** the following diagram shows where the original top-left value `1` ends up.

```text
90° CW: top-right       90° ACW: bottom-left    180°: bottom-right

┌─────┬─────┬─────┐   ┌─────┬─────┬─────┐   ┌─────┬─────┬─────┐
│  7  │  4  │ [1] │   │  3  │  6  │  9  │   │  9  │  8  │  7  │
├─────┼─────┼─────┤   ├─────┼─────┼─────┤   ├─────┼─────┼─────┤
│  8  │  5  │  2  │   │  2  │  5  │  8  │   │  6  │  5  │  4  │
├─────┼─────┼─────┤   ├─────┼─────┼─────┤   ├─────┼─────┼─────┤
│  9  │  6  │  3  │   │ [1] │  4  │  7  │   │  3  │  2  │ [1] │
└─────┴─────┴─────┘   └─────┴─────┴─────┘   └─────┴─────┴─────┘
```

The bracketed `1` is the same original element in all three examples. The diagrams are independent rotations of the original matrix, not successive turns.


```cpp
// 90° clockwise
result[j][n - 1 - i] = matrix[i][j];

// 90° anticlockwise
result[m - 1 - j][i] = matrix[i][j];

// 180°
result[n - 1 - i][m - 1 - j] = matrix[i][j];
```

Choose only one of the above assignments for the requested rotation. They are alternatives, not three instructions to execute in the same loop.

### The common code pattern

```cpp
for (int i = 0; i < n; i++) {
    for (int j = 0; j < m; j++) {
        // Calculate newRow and newCol using the required formula.
        result[newRow][newCol] = matrix[i][j];
    }
}
```

**Time:** O(n × m) | **Result storage:** O(n × m) | **Working space excluding result:** O(1) for whole-matrix rotation.

## 28. Final Summary

Matrix rotation is not about changing values. It is about changing positions. When extra space is allowed, create a second matrix, read from the original and store each element at its new location. This keeps all original data safe.

Before moving on, check your understanding:

- [ ] I can explain why we use a separate result matrix.
- [ ] I know how to reverse an index and why we subtract one.
- [ ] I can determine the output dimensions for any standard rotation.
- [ ] I can derive the three main formulas, rather than only memorize them.
- [ ] I can implement and dry-run the solution in C++ or JavaScript.
- [ ] I can handle rectangular matrices, large K and edge cases.
- [ ] I can explain the approach and its complexity in an exam or interview.
- [ ] I know when this approach will not meet the problem's constraints.

> **Same traversal + different destination index = different matrix rotation.**
>
> First draw the movement. Then find the new position. Finally write the code.

### Next Chapter: 02 — 2D Array Rotation Without Extra Space

We will learn to rotate a square matrix without allocating a second full matrix, using transpose and reversal, safe swaps, four-way swapping, and layer-by-layer techniques. The goal is to solve in-place rotation problems such as LeetCode 48 in O(n²) time and O(1) auxiliary space.

---

**End of Chapter 01.**
