# **Chapter 01: 2D Array Rotation Using Extra Space**

**Zero to Monster | Data Structures & Algorithms | C++ & JavaScript | Exams & Interviews**

In this chapter, we will learn 2D array rotation from the very beginning. We will first understand why we need another matrix, how the elements change their positions, how to build rotation formulas, and how to apply these concepts to different DSA problems.

You do not need to know advanced mathematics, recursion, or any pointer technique to understand this chapter. Basic arrays and loops are enough.

## **Learning roadmap**

| Goal | Start here |
|---|---|
| Learn from scratch | [Why use a second matrix?](#2-why-do-we-use-extra-space) and [base cases](#base-cases-before-the-loops) |
| Write the algorithm | [Derive the mapping](#12-how-to-derive-rotation-formulas-without-memorizing) and [run it in C++ or JavaScript](#16-universal-matrix-rotation-algorithm) |
| Work with images or sampled grids | [Rotate by any angle](#rotate-by-any-angle-with-extra-space), including a worked 80° example |
| Prepare for an interview | [Prove the mapping](#14-why-does-the-rotation-algorithm-work), [review complexity](#24-time-and-space-complexity), and [test yourself](#29-chapter-mastery-test) |
| Look up a formula | [Revision cheat sheet](#30-complete-revision-cheat-sheet) |

A quarter turn is an exact rearrangement of cells. An angle such as 80° usually places grid points between cells, so a digital image needs a sampling rule. Both approaches write to a separate output.

# **Part A — Build the Foundation**

## **1. What is 2D Array Rotation?**

A **2D array**, also called a matrix, is a collection of elements arranged in rows and columns.

Matrix rotation is the process of changing the positions of these elements by turning the matrix through a particular angle and direction.

### **Real-life example**

Imagine writing numbers on a piece of paper and turning the paper to the right.

![Paper turning clockwise around its center](./Images/Paper.png)

The numbers do not change, but they appear in different positions. That is exactly what we do in matrix rotation.

Turning a piece of paper clockwise changes the positions of the numbers, not their values.

Look at the number `1`:

```
Before rotation: [0][0]
After rotation:  [0][2]
```

The value is still `1`. Only its position has changed.

| What changes?               | What remains unchanged?                    |
| --------------------------- | ------------------------------------------ |
| Element positions           | Element values                             |
| Orientation of the matrix   | Total number of elements                   |
| Row and column arrangement  | Frequency of each value                    |
| Sometimes matrix dimensions | Original input in the extra-space approach |

The fundamental question behind matrix rotation is:

**If an element is currently at&#x20;**`[i][j]`**, where should it be placed after rotation?**

Once we know the answer to this question, matrix rotation becomes much easier.

## **2. Why Do We Use Extra Space?**

Whenever we try to rotate a 2D array by directly placing elements at their new positions inside the original matrix, we may overwrite some original values before we have moved them.

Because of this, we may lose the original data required for the remaining rotation operations.

To solve this problem, we create another 2D array with the required dimensions, where we keep storing the elements of the original matrix at their new rotated positions.

This approach is known as **Out-of-Place Matrix Rotation** or **Matrix Rotation Using Extra Space**.

### **2.1 Understanding the overwriting problem**

Suppose we want to rotate the following matrix by 90° clockwise.

![Direct writes overwrite values that rotation still needs](./Images/Extra-Space.png)

The element `1` needs to move from `[0][0]` to `[0][2]`.

```
matrix[0][2] = matrix[0][0];
```

What happened?

The original value `3` has been replaced by `1`. But we have not yet moved `3` to its correct rotated position.

Now, when we try to move the original `3`:

```
matrix[2][2] = matrix[0][2];
```

We get `1` instead of `3`.

```
Original        First assignment      Second assignment

1  2  3         1  2  1               1  2  1
4  5  6   ──►   4  5  6        ──►    4  5  6
7  8  9         7  8  9               7  8  1

                3 is lost             9 is also lost
```

This is called **data overwriting**.

Even though we may calculate the correct destination index, our solution becomes incorrect because the original values are no longer available.

### **2.2 Solution — Create another matrix**

Instead of modifying the original matrix, we create a separate matrix called `result`.

![Source and destination matrices stored separately](./Images/another-matrix.png)

```
result[0][2] = matrix[0][0];
```

Now the original `3` is still present at `matrix[0][2]`. We can safely move it later.

```
result[2][2] = matrix[0][2];
```

| Original matrix          | Result matrix            |
| ------------------------ | ------------------------ |
| Used for reading         | Used for writing         |
| Contains original values | Contains rotated values  |
| Remains unchanged        | Updated during traversal |

### **2.3 Advantages and disadvantages**

| Advantages                           | Disadvantages                                      |
| ------------------------------------ | -------------------------------------------------- |
| Easy to understand                   | Requires additional memory                         |
| Prevents overwriting original values | Creates another matrix                             |
| Works with rectangular matrices      | Does not satisfy explicit in-place constraints     |
| Easy to implement and debug          | Can require significant storage for large matrices |

> **Important:** Extra space is not compulsory for matrix rotation. We can also rotate matrices in-place using safe swapping techniques. We will learn those techniques in Chapter 02.

## **3. Basic Concepts Required for Matrix Rotation**

Before learning rotation algorithms, we need to understand three important concepts.

### **3.1 Row and column indexing**

Every element in a matrix has two indices.

![Zero-based row and column labels on a matrix](./Images/Row-and-column-indexing.png)

```
matrix[i][j]
```

| Symbol  | Meaning                 |
| ------- | ----------------------- |
| `n`     | Total number of rows    |
| `m`     | Total number of columns |
| `i`     | Current row index       |
| `j`     | Current column index    |
| `n - 1` | Last row index          |
| `m - 1` | Last column index       |

For example:

```
matrix[1][2]  // Value = 6
matrix[2][0]  // Value = 7
matrix[0][1]  // Value = 2
```

### **Finding matrix dimensions**

**C++**

```
int n = matrix.size();
int m = matrix[0].size();
```

**JavaScript**

```
let n = matrix.length;
let m = matrix[0].length;
```

Always check whether the matrix is empty before accessing `matrix[0]`.

### **3.2 Matrix traversal**

Traversal means visiting every element of a data structure.

We can traverse a complete matrix using two nested loops.

Visit every column of a row before moving to the next row.

```
// C++
for (int i = 0; i < n; i++) {
    for (int j = 0; j < m; j++) {
        cout << matrix[i][j] << " ";
    }
}
```

```
// JavaScript
for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
        console.log(matrix[i][j]);
    }
}
```

The outer loop selects the row. The inner loop visits every column in that row.

We do not need different traversal algorithms for every standard rotation.

**We only need to change the destination index.**

### **3.3 Reverse indexing**

Reverse indexing is one of the most important concepts behind matrix rotation.

Suppose we have an array containing five elements.

The element at index `0` moves to index `4`. The element at index `1` moves to index `3`.

![Old and new positions when reversing five indices](./Images/Reverse-indexing.png)

How can we calculate this?

The new index is `length - 1 - oldIndex`.

| Old index | Calculation | New index |
| --------- | ----------- | --------- |
| 0         | 5 - 1 - 0   | 4         |
| 1         | 5 - 1 - 1   | 3         |
| 2         | 5 - 1 - 2   | 2         |
| 3         | 5 - 1 - 3   | 1         |
| 4         | 5 - 1 - 4   | 0         |

Why do we subtract `1`? Because indexing starts from zero. An array containing five elements has its last index at `4`, not `5`.

For a matrix:

```
Reverse the row index:       n - 1 - i
Reverse the column index:    m - 1 - j
Exchange the indices:        (i, j) → (j, i)
```

These three operations are the foundation of every standard matrix rotation formula.

## **4. Understanding Matrix Dimensions**

Before creating the result matrix, we need to determine how many rows and columns it should contain.

**Square matrix**

3 × 3

**Rectangular matrix**

2 × 4

A square matrix has an equal number of rows and columns. A non-square rectangular matrix has different row and column counts.

### **What happens after rotation?**

The rows become columns, and the columns become rows during a quarter turn.

| Rotation          | Original size | Result size |
| ----------------- | ------------- | ----------- |
| 90° clockwise     | n × m         | m × n       |
| 90° anticlockwise | n × m         | m × n       |
| 180°              | n × m         | n × m       |
| 270°              | n × m         | m × n       |
| 360°              | n × m         | n × m       |

### **Creating another matrix in C++**

```
// For 90° and 270°
vector<vector<int>> result(m, vector<int>(n, 0));

// For 180° and 360°
vector<vector<int>> result(n, vector<int>(m, 0));
```

### **Creating another matrix in JavaScript**

```
// For 90° and 270°
let result = Array.from(
    { length: m },
    () => new Array(n).fill(0)
);
```

For 180°, exchange `m` and `n` in the allocation.

Remember that both matrices contain the same total number of elements, but their shapes may be different.

### Base cases before the loops

Here, a base case is an input you can handle before traversing the cells. The rotation algorithm itself uses loops.

| Input or condition | Action |
|---|---|
| Empty input `[]` | Return `[]` before accessing row zero. |
| Rectangular input with zero columns, such as `[[], []]` | Return `[]` by this chapter's convention. |
| Uneven row lengths, such as `[[], [5]]` | Reject the input. Check all row lengths before the zero-column return. |
| A turn equivalent to 0° | Return a copy with independent rows. |
| One cell, one row, or one column | A one-cell grid returns an independent one-cell copy. For 90° or 270°, a row becomes a column and a column becomes a row. |
| Angle outside the contract | The exact routine accepts integer multiples of 90°. The sampled-grid routine accepts finite angles. |

# **Part B — Master All Matrix Rotation Algorithms**

## **5. Different Types of Matrix Rotation**

There are four unique orientations when a matrix is rotated in multiples of 90°.

![The four exact orientations of a sample matrix](./Images/All-rotation-%20outputs.png)

You only need to master three main formulas. The remaining rotations are equivalent to these three or the original orientation.

Use zero-based coordinates `(i, j)` in an `n × m` source. Positive angles turn clockwise in this chapter.

| Normalized clockwise angle | Write the source cell into | Result shape |
|---:|---|---|
| 0° | `result[i][j]` | `n × m` |
| 90° | `result[j][n - 1 - i]` | `m × n` |
| 180° | `result[n - 1 - i][m - 1 - j]` | `n × m` |
| 270° (90° anticlockwise) | `result[m - 1 - j][i]` | `m × n` |

## **6. 90° Clockwise Matrix Rotation**

Clockwise rotation means rotating the matrix towards the right, in the same direction as the hands of a clock.

![A 3 by 3 matrix after a 90-degree clockwise turn](./Images/90Deg.png)

### **6.1 Understanding the movement**

Observe the first row:

```
Original row 0             Result column 2

┌───┬───┬───┐                    ┌───┐
│ 1 │ 2 │ 3 │                    │ 1 │
└───┴───┴───┘         ──►        ├───┤
                                 │ 2 │
                                 ├───┤
                                 │ 3 │
                                 └───┘
```

The first row becomes the last column. The elements are stored from top to bottom in the same order.

### **6.2 How do we calculate the new position?**

There are two things happening simultaneously.

**First:** The original column index becomes the new row index.

```
Old column j → New row j
```

**Second:** The original row index becomes the new column index, but in reverse order.

```
Old row 0 → New column 2
Old row 1 → New column 1
Old row 2 → New column 0
```

We already know how to reverse an index.

Therefore:

```
New row index    = j
New column index = n - 1 - i
```

### **6.3 Formula**

The destination of `(i, j)` is `(j, n - 1 - i)`.

```
result[j][n - 1 - i] = matrix[i][j];
```

**Why do we use&#x20;**`n`**&#x20;instead of&#x20;**`m`**?**

Because we are reversing the original row index `i`. The original matrix has `n` rows, so the last valid row index is `n - 1`.

### **6.4 Complete dry run**

Consider:

```
matrix:

1  2  3
4  5  6
7  8  9

n = 3
m = 3
```

Initially, create a result matrix of size `3 × 3`.

```
.  .  .
.  .  .
.  .  .
```

Here, `.` represents an unfilled position.

**Iteration 1:**

```
i = 0;
j = 0;

// result[j][n - 1 - i] = matrix[i][j];

result[0][3 - 1 - 0] = matrix[0][0];

result[0][2] = 1;
```

**Iteration 2:**

```
i = 0;
j = 1;

result[1][3 - 1 - 0] = matrix[0][1];

result[1][2] = 2;
```

**Iteration 3:**

```
i = 0;
j = 2;

result[2][3 - 1 - 0] = matrix[0][2];

result[2][2] = 3;
```

**Step 1**

**Step 2**

**Step 3**

The complete first row has now become the last column.

### **Complete iteration table**

| Step | i | j | Value | Destination |
| ---- | - | - | ----- | ----------- |
| 1    | 0 | 0 | 1     | `[0][2]`    |
| 2    | 0 | 1 | 2     | `[1][2]`    |
| 3    | 0 | 2 | 3     | `[2][2]`    |
| 4    | 1 | 0 | 4     | `[0][1]`    |
| 5    | 1 | 1 | 5     | `[1][1]`    |
| 6    | 1 | 2 | 6     | `[2][1]`    |
| 7    | 2 | 0 | 7     | `[0][0]`    |
| 8    | 2 | 1 | 8     | `[1][0]`    |
| 9    | 2 | 2 | 9     | `[2][0]`    |

After row 0

After row 1

Final result

### **6.5 Algorithm**

1. Find the original number of rows and columns.
2. Create a result matrix of size `m × n`.
3. Traverse the original matrix.
4. Calculate the destination index of each element.
5. Store the element in the result matrix.
6. Return the result.

### **6.6 C++ implementation**

```
#include <vector>
using namespace std;

vector<vector<int>> rotate90Clockwise(
    const vector<vector<int>>& matrix
) {
    if (matrix.empty() || matrix[0].empty()) {
        return {};
    }

    int n = matrix.size();
    int m = matrix[0].size();

    // Create another matrix
    vector<vector<int>> result(m, vector<int>(n, 0));

    // Traverse the original matrix
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {

            int newRow = j;
            int newCol = n - 1 - i;

            result[newRow][newCol] = matrix[i][j];
        }
    }

    return result;
}
```

### **6.7 JavaScript implementation**

```
function rotate90Clockwise(matrix) {
    if (matrix.length === 0 || matrix[0].length === 0) {
        return [];
    }

    let n = matrix.length;
    let m = matrix[0].length;

    let result = Array.from(
        { length: m },
        () => new Array(n).fill(0)
    );

    for (let i = 0; i < n; i++) {
        for (let j = 0; j < m; j++) {

            let newRow = j;
            let newCol = n - 1 - i;

            result[newRow][newCol] = matrix[i][j];
        }
    }

    return result;
}
```

**Time complexity:** O(n × m)

**Extra result storage:** O(n × m)

## **7. 90° Anticlockwise Matrix Rotation**

Anticlockwise rotation means turning the matrix towards the left, in the opposite direction of the hands of a clock.

![A matrix after a 90-degree anticlockwise turn](./Images/90Deg-Anticlockwise%20Rotation.png)

### **7.1 Understanding the movement**

Observe the first column.

```
Original column 0           Result row 2

┌───┐
│ 1 │
├───┤                       ┌───┬───┬───┐
│ 4 │         ──────►       │ 1 │ 4 │ 7 │
├───┤                       └───┴───┴───┘
│ 7 │
└───┘
```

The first column becomes the last row.

### **7.2 Deriving the formula**

```
Original column j → New row in reverse order
Original row i    → New column directly
```

Therefore:

```
New row index    = m - 1 - j
New column index = i
```

The destination of `(i, j)` is `(m - 1 - j, i)`.

```
result[m - 1 - j][i] = matrix[i][j];
```

This time, we reverse the original column index. That is why we use `m`, not `n`.

### **7.3 Dry run**

For the first element:

```
i = 0;
j = 0;

result[3 - 1 - 0][0] = matrix[0][0];

result[2][0] = 1;
```

For the second element:

```
i = 0;
j = 1;

result[3 - 1 - 1][0] = matrix[0][1];

result[1][0] = 2;
```

For the third element:

```
i = 0;
j = 2;

result[3 - 1 - 2][0] = matrix[0][2];

result[0][0] = 3;
```

**Step 1**

**Step 2**

**Step 3**

| Value | Original position | New position |
| ----- | ----------------- | ------------ |
| 1     | `[0][0]`          | `[2][0]`     |
| 2     | `[0][1]`          | `[1][0]`     |
| 3     | `[0][2]`          | `[0][0]`     |
| 4     | `[1][0]`          | `[2][1]`     |
| 5     | `[1][1]`          | `[1][1]`     |
| 6     | `[1][2]`          | `[0][1]`     |
| 7     | `[2][0]`          | `[2][2]`     |
| 8     | `[2][1]`          | `[1][2]`     |
| 9     | `[2][2]`          | `[0][2]`     |

```
After row 0       After row 1       Final result

3  .  .           3  6  .           3  6  9
2  .  .    ──►    2  5  .    ──►    2  5  8
1  .  .           1  4  .           1  4  7
```

### **7.4 C++ implementation**

```
vector<vector<int>> rotate90Anticlockwise(
    const vector<vector<int>>& matrix
) {
    if (matrix.empty() || matrix[0].empty()) {
        return {};
    }

    int n = matrix.size();
    int m = matrix[0].size();

    vector<vector<int>> result(m, vector<int>(n, 0));

    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {

            result[m - 1 - j][i] = matrix[i][j];
        }
    }

    return result;
}
```

### **7.5 JavaScript implementation**

```
function rotate90Anticlockwise(matrix) {
    if (!matrix.length || !matrix[0].length) {
        return [];
    }

    let n = matrix.length;
    let m = matrix[0].length;

    let result = Array.from(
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

**Time complexity:** O(n × m)

**Extra result storage:** O(n × m)

## **8. 180° Matrix Rotation**

A 180° rotation means turning a matrix through half a complete circle.

Both clockwise and anticlockwise 180° rotations produce the same result.

![A matrix after a 180-degree turn](./Images/180Deg-Matrix%20Rotation.png)

### **8.1 Understanding the movement**

The first row becomes the last row, but the order of elements is also reversed.

```
Row 0:  1  2  3   ──►   Row 2:  3  2  1

Row 1:  4  5  6   ──►   Row 1:  6  5  4

Row 2:  7  8  9   ──►   Row 0:  9  8  7
```

Unlike 90° rotation, the row and column indices do not exchange their roles. We simply reverse both indices.

```
New row index    = n - 1 - i
New column index = m - 1 - j
```

### **8.2 Formula**

The destination of `(i, j)` is `(n - 1 - i, m - 1 - j)`.

```
result[n - 1 - i][m - 1 - j] = matrix[i][j];
```

### **8.3 Dry run**

| Value | Original position | New position |
| ----- | ----------------- | ------------ |
| 1     | `[0][0]`          | `[2][2]`     |
| 2     | `[0][1]`          | `[2][1]`     |
| 3     | `[0][2]`          | `[2][0]`     |
| 4     | `[1][0]`          | `[1][2]`     |
| 5     | `[1][1]`          | `[1][1]`     |
| 6     | `[1][2]`          | `[1][0]`     |
| 7     | `[2][0]`          | `[0][2]`     |
| 8     | `[2][1]`          | `[0][1]`     |
| 9     | `[2][2]`          | `[0][0]`     |

```
After row 0       After row 1       Final result

.  .  .           .  .  .           9  8  7
.  .  .    ──►    6  5  4    ──►    6  5  4
3  2  1           3  2  1           3  2  1
```

### **8.4 C++ implementation**

```
vector<vector<int>> rotate180(
    const vector<vector<int>>& matrix
) {
    if (matrix.empty() || matrix[0].empty()) {
        return {};
    }

    int n = matrix.size();
    int m = matrix[0].size();

    vector<vector<int>> result(n, vector<int>(m, 0));

    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {

            result[n - 1 - i][m - 1 - j] = matrix[i][j];
        }
    }

    return result;
}
```

### **8.5 JavaScript implementation**

```
function rotate180(matrix) {
    if (!matrix.length || !matrix[0].length) {
        return [];
    }

    let n = matrix.length;
    let m = matrix[0].length;

    let result = Array.from(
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

**Time complexity:** O(n × m)

**Extra result storage:** O(n × m)

## **9. Understanding 270° and 360° Rotation**

We do not need separate algorithms for every possible rotation angle.

After completing four 90° rotations, the matrix returns to its original orientation.

![Comparison of 270-degree and 360-degree clockwise turns](./Images/270Deg-and-360Deg-Matrix-Rotation.png)

| Requested rotation | Equivalent rotation |
| ------------------ | ------------------- |
| 270° clockwise     | 90° anticlockwise   |
| 270° anticlockwise | 90° clockwise       |
| 360°               | No change           |
| 450° clockwise     | 90° clockwise       |
| 540° clockwise     | 180°                |
| 720°               | No change           |

```
// 270° Clockwise
result[m - 1 - j][i] = matrix[i][j];

// 270° Anticlockwise
result[j][n - 1 - i] = matrix[i][j];

// 360° (if a separate copy is required)
result[i][j] = matrix[i][j];
```

These are separate alternatives, not three assignments to execute together.

## **10. Rotating Rectangular Matrices**

Many beginners can solve square matrix rotation problems but make mistakes when the matrix is rectangular.

This happens because, in a square matrix, `n` and `m` are equal. Using the wrong variable may accidentally produce the correct answer.

Consider a `2 × 4` matrix.

![Output shapes and cell arrangements after rotating a 2 by 4 matrix](./Images/Rotation-of-Rectangular-Matrices.png)

```text
Source (2 × 4)    90° CW (4 × 2)    90° ACW (4 × 2)    180° (2 × 4)
1  2  3  4       5  1              4  8               8  7  6  5
5  6  7  8       6  2              3  7               4  3  2  1
                 7  3              2  6
                 8  4              1  5
```

Here:

```
n = 2;
m = 4;
```

Let's calculate the new position of `4` during clockwise rotation.

```
Original position = (0, 3)

New row    = j         = 3
New column = n - 1 - i = 2 - 1 - 0 = 1

New position = (3, 1)
```

If we mistakenly use `m - 1 - i`, the result would have column index `3`. But the result contains only two columns.

This would cause an out-of-bounds error.

### **Complete rectangular matrix dry run**

| Value | Source | 90° CW | 90° ACW | 180°  |
| ----- | ------ | ------ | ------- | ----- |
| 1     | (0,0)  | (0,1)  | (3,0)   | (1,3) |
| 2     | (0,1)  | (1,1)  | (2,0)   | (1,2) |
| 3     | (0,2)  | (2,1)  | (1,0)   | (1,1) |
| 4     | (0,3)  | (3,1)  | (0,0)   | (1,0) |
| 5     | (1,0)  | (0,0)  | (3,1)   | (0,3) |
| 6     | (1,1)  | (1,0)  | (2,1)   | (0,2) |
| 7     | (1,2)  | (2,0)  | (1,1)   | (0,1) |
| 8     | (1,3)  | (3,0)  | (0,1)   | (0,0) |

### **A larger example — 6 × 6 matrix**

The same formula works for a `2 × 2`, `6 × 6`, `100 × 100` or any nonempty rectangular matrix.

You never need to write a separate formula just because the matrix is larger.

## **11. Predict the Next Write**

Rotate `[[1, 2, 3], [4, 5, 6]]` clockwise. Draw three output rows with two columns each. Follow the source in row order and write down the destination of each value before checking the answer.

<details>
<summary>Reveal the six writes</summary>

| Source cell | Value | Destination |
|---|---:|---|
| `(0, 0)` | 1 | `(0, 1)` |
| `(0, 1)` | 2 | `(1, 1)` |
| `(0, 2)` | 3 | `(2, 1)` |
| `(1, 0)` | 4 | `(0, 0)` |
| `(1, 1)` | 5 | `(1, 0)` |
| `(1, 2)` | 6 | `(2, 0)` |

The result is `[[4, 1], [5, 2], [6, 3]]`. Try the same exercise for a single row and a single column.

</details>

# **Part C — Develop Advanced Problem-Solving Skills**

## **12. How to Derive Rotation Formulas Without Memorizing**

Imagine that you are sitting in a technical interview and you completely forget the rotation formula.

How will you solve the problem?

Instead of remembering the formula, draw a small matrix and observe how the rows and columns move.

```
A  B  C
D  E  F
```

When we move towards the right in the original matrix, we move down in the rotated matrix. This means the old column index becomes the new row index.

When we move down in the original matrix, we move left in the rotated matrix. This means the old row index becomes the new column index in reverse order.

That's how we derive the clockwise rotation formula.

### **General index transformation pattern**

| Rotation          | Exchange indices? | Reverse which original index? |
| ----------------- | ----------------- | ----------------------------- |
| 90° clockwise     | Yes               | Row                           |
| 90° anticlockwise | Yes               | Column                        |
| 180°              | No                | Both                          |
| 360°              | No                | Neither                       |

### **The four-corner technique**

Whenever you are confused about a rotation direction, check the four corners.

| Original corner | After 90° clockwise | After 90° anticlockwise | After 180° |
|---|---|---|---|
| Top left | Top right | Bottom left | Bottom right |
| Top right | Bottom right | Top left | Bottom left |
| Bottom right | Bottom left | Top right | Top left |
| Bottom left | Top left | Bottom right | Top right |

This is one of the easiest ways to verify your rotation formula before implementing it.

## **13. Two Different Approaches — Push and Pull**

There are two ways to think about rotation using extra space.

### **13.1 Push approach (Source to destination)**

We traverse the original matrix and calculate where each element should go.

```
result[newRow][newCol] = matrix[i][j];
```

For 90° clockwise rotation:

```
result[j][n - 1 - i] = matrix[i][j];
```

### **13.2 Pull approach (Destination to source)**

Instead of traversing the original matrix, we traverse the result matrix and calculate which original element belongs at the current result position.

**Push approach**

Where should this element go?

**Pull approach**

Where should this value come from?

For 90° clockwise rotation:

```
for (int r = 0; r < m; r++) {
    for (int c = 0; c < n; c++) {

        result[r][c] = matrix[n - 1 - c][r];
    }
}
```

### **Formula comparison**

| Rotation | Push destination | Pull source      |
| -------- | ---------------- | ---------------- |
| 90° CW   | `(j, n-1-i)`     | `(n-1-c, r)`     |
| 90° ACW  | `(m-1-j, i)`     | `(c, m-1-r)`     |
| 180°     | `(n-1-i, m-1-j)` | `(n-1-r, m-1-c)` |

Both approaches have the same time and space complexity when creating the complete result.

However, the pull approach is especially useful when the question asks for only one element of the rotated matrix.

### **Interview variation**

Find the value at `[0][0]` after clockwise rotation without rotating the entire matrix.

```
Original matrix:

1  2  3
4  5  6
7  8  9
```

Using the pull formula:

```
matrix[n - 1 - c][r]

matrix[3 - 1 - 0][0]

matrix[2][0] = 7
```

We found the answer without creating another matrix or traversing the entire input.

**Time: O(1) | Space: O(1)**

## **14. Why Does the Rotation Algorithm Work?**

An interviewer may ask you to prove that your solution is correct.

Consider the 90° clockwise formula.

```
result[j][n - 1 - i] = matrix[i][j];
```

We need to verify three things.

### **Every destination index is valid**

The result contains `m` rows and `n` columns.

```
0 ≤ j         ≤ m - 1
0 ≤ n - 1 - i ≤ n - 1
```

Both destination indices are within the result matrix.

### **No two original positions share the same destination**

Suppose a result position is `(r, c)`.

We can find its original position:

```
j = r
i = n - 1 - c
```

There is exactly one original position for that result position.

Therefore, two different original cells cannot accidentally overwrite each other in the result.

### **Every result cell gets filled**

The original matrix contains `n × m` cells. The result also contains `n × m` cells.

Since every original cell moves to a different valid result cell, every result cell must be filled exactly once.

This is known as a **bijection**, a one-to-one mapping between the source and destination positions.

The same reasoning applies to the other rotation formulas because exchanging and reversing indices are reversible operations.

## **15. Rotating a Matrix K Times**

Suppose an interviewer asks you to rotate a matrix 1,000,003 times clockwise, where each rotation is 90°.

Should you execute your rotation function 1,000,003 times?

No. Every four quarter turns return the matrix to its original position.

```
k = k % 4;
```

| k % 4 | Required operation |
| ----- | ------------------ |
| 0     | No rotation        |
| 1     | 90° clockwise      |
| 2     | 180°               |
| 3     | 90° anticlockwise  |

For `K = 1,000,003`, the remainder is `3`. Apply one 270° clockwise turn, which is equivalent to one 90° anticlockwise turn.

### **Handling negative rotations**

We can use negative angles to represent anticlockwise rotations.

```
angle = ((angle % 360) + 360) % 360;
```

| Given angle | Normalized clockwise angle |
| ----------- | -------------------------- |
| -90°        | 270°                       |
| -180°       | 180°                       |
| -270°       | 90°                        |
| -360°       | 0°                         |
| 810°        | 90°                        |

For negative quarter-turn counts, use:

```
k = ((k % 4) + 4) % 4;
```

Instead of performing K rotations and spending O(K × n × m) time, we can perform one direct transformation in O(n × m) time.

## **16. Universal Matrix Rotation Algorithm**

Now we can combine all the standard rotation formulas into one reusable function.

This function will support square matrices, rectangular matrices, negative angles and any supported multiple of 90°.

### **C++ implementation**

```
#include <vector>
#include <stdexcept>
using namespace std;

vector<vector<int>> rotateMatrix(
    const vector<vector<int>>& matrix,
    long long angle
) {
    if (angle % 90 != 0) {
        throw invalid_argument("Invalid rotation angle");
    }

    angle = ((angle % 360) + 360) % 360;

    if (matrix.empty()) return {};

    int n = matrix.size();
    int m = matrix[0].size();

    // Validate that the input is rectangular
    for (const auto& row : matrix) {
        if (row.size() != static_cast<size_t>(m)) {
            throw invalid_argument("Invalid matrix");
        }
    }

    if (m == 0) return {};

    // Return a separate copy if no rotation is needed
    if (angle == 0) return matrix;

    bool swapSize = angle == 90 || angle == 270;

    int rows = swapSize ? m : n;
    int cols = swapSize ? n : m;

    vector<vector<int>> result(
        rows, vector<int>(cols, 0)
    );

    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {

            if (angle == 90) {
                result[j][n - 1 - i] = matrix[i][j];
            }
            else if (angle == 180) {
                result[n - 1 - i][m - 1 - j] = matrix[i][j];
            }
            else {
                result[m - 1 - j][i] = matrix[i][j];
            }
        }
    }

    return result;
}
```

### **JavaScript implementation**

```
function rotateMatrix(matrix, angle) {

    if (!Number.isSafeInteger(angle) || angle % 90 !== 0) {
        throw new Error("Invalid rotation angle");
    }

    angle = ((angle % 360) + 360) % 360;

    if (!Array.isArray(matrix)) {
        throw new Error("Invalid matrix");
    }

    if (matrix.length === 0) return [];

    if (!Array.isArray(matrix[0])) {
        throw new Error("Invalid matrix");
    }

    let n = matrix.length;
    let m = matrix[0].length;

    // Validate matrix dimensions
    for (let row of matrix) {
        if (!Array.isArray(row) || row.length !== m) {
            throw new Error("Invalid rectangular matrix");
        }
    }

    if (m === 0) return [];

    if (angle === 0) {
        return matrix.map(row => [...row]);
    }

    let swapSize = angle === 90 || angle === 270;

    let rows = swapSize ? m : n;
    let cols = swapSize ? n : m;

    let result = Array.from(
        { length: rows },
        () => new Array(cols).fill(0)
    );

    for (let i = 0; i < n; i++) {
        for (let j = 0; j < m; j++) {

            if (angle === 90) {
                result[j][n - 1 - i] = matrix[i][j];
            }
            else if (angle === 180) {
                result[n - 1 - i][m - 1 - j] = matrix[i][j];
            }
            else {
                result[m - 1 - j][i] = matrix[i][j];
            }
        }
    }

    return result;
}
```

### **Example usage**

```
let matrix = [
    [1, 2, 3],
    [4, 5, 6]
];

console.log(rotateMatrix(matrix, 90));
console.log(rotateMatrix(matrix, -90));
console.log(rotateMatrix(matrix, 180));
console.log(rotateMatrix(matrix, 270));
console.log(rotateMatrix(matrix, 450));
```

These implementations assume dense arrays containing ordinary values such as integers. They validate rectangular dimensions and rotation angles. For other angles, use [the sampled-grid approach](#rotate-by-any-angle-with-extra-space).

# **Part D — Apply Matrix Rotation to Different DSA Problems**

## **17. Matrix Rotation vs Other Matrix Transformations**

Not every question containing the word "rotate" requires the same algorithm.

First, understand what the question actually wants to transform.

```text
Original    Transpose    Horizontal flip    Vertical flip
1  2  3     1  4         3  2  1            4  5  6
4  5  6     2  5         6  5  4            1  2  3
            3  6
```

| Operation         | Formula                               |
| ----------------- | ------------------------------------- |
| Transpose         | `result[j][i] = matrix[i][j]`         |
| Horizontal flip   | `result[i][m-1-j] = matrix[i][j]`     |
| Vertical flip     | `result[n-1-i][j] = matrix[i][j]`     |
| 90° clockwise     | `result[j][n-1-i] = matrix[i][j]`     |
| 90° anticlockwise | `result[m-1-j][i] = matrix[i][j]`     |
| 180°              | `result[n-1-i][m-1-j] = matrix[i][j]` |

All these operations follow the same fundamental principle: calculate a new position for an existing element.

### **Pattern recognition**

| Question asks you to...           | Technique                   |
| --------------------------------- | --------------------------- |
| Turn the complete matrix          | Whole-matrix rotation       |
| Exchange rows and columns         | Transpose                   |
| Mirror the matrix                 | Horizontal or vertical flip |
| Rotate a selected square          | Submatrix rotation          |
| Move elements around a boundary   | Border rotation             |
| Rotate every individual ring      | Layer rotation              |
| Shift all elements by K positions | Circular grid shifting      |
| Match another rotated matrix      | Rotation comparison         |

## **18. Submatrix Rotation Using Extra Space**

A submatrix is a smaller rectangular or square section inside a larger matrix.

Sometimes we do not want to rotate the complete matrix. We only want to rotate a selected block.

The selected block starts at:

```
top  = 1
left = 1
size = 2
```

The block must fit inside the source matrix. A square block can turn 90° within its original region. A non-square block swaps height and width after that turn, so a problem that allows it must specify where the resized block goes and how it interacts with neighboring cells.

Inside the block, we can use our normal clockwise rotation formula.

```
Local coordinates:

(0,0)  (0,1)
(1,0)  (1,1)

After adding the starting position:

(1,1)  (1,2)
(2,1)  (2,2)
```

### **General formula**

```
result[top + j][left + size - 1 - i]
    = matrix[top + i][left + j];
```

### **JavaScript implementation**

```
function rotateBlock(matrix, top, left, size) {

    // Copy the entire matrix
    let result = matrix.map(row => [...row]);

    for (let i = 0; i < size; i++) {
        for (let j = 0; j < size; j++) {

            result[top + j][left + size - 1 - i]
                = matrix[top + i][left + j];
        }
    }

    return result;
}
```

The code assumes that the selected square block lies completely inside the matrix.

The advantage of using another matrix is that every element outside the selected block remains unchanged.

**Time:** O(n × m), including the full matrix copy.

**Space:** O(n × m).

The rotation of the selected block alone takes O(size²) time.

## **19. Border and Layer Rotation**

Border rotation is different from rotating the entire matrix through 90°.

Here, the elements move around the boundary by a certain number of positions.

### **19.1 Understanding a matrix ring**

Read the boundary in clockwise order.

```
Ring = [1, 2, 3, 6, 9, 8, 7, 4]
```

To rotate the ring by one position clockwise:

```
Original ring:

1  2  3  6  9  8  7  4

After shifting right by 1:

4  1  2  3  6  9  8  7
```

Now place the shifted elements back into their respective boundary cells.

### **Formula for circular shifting**

```
newPosition = (oldPosition + k) % ringLength;
```

For anticlockwise movement, we can normalize a negative value of `k`.

### **19.2 Rotating multiple layers**

A larger matrix may contain multiple rings.

Every ring has its own length and must be rotated independently.

For a ring containing `h` rows and `w` columns, with both dimensions at least two:

```
Ring length = 2h + 2w - 4
```

We subtract four to avoid counting the corners twice.

### **JavaScript implementation — All complete rings**

```
function rotateLayers(matrix, k) {
    if (!matrix.length || !matrix[0].length) {
        return [];
    }

    let n = matrix.length;
    let m = matrix[0].length;

    let result = matrix.map(row => [...row]);

    let top = 0;
    let bottom = n - 1;
    let left = 0;
    let right = m - 1;

    while (top < bottom && left < right) {

        let ring = [];

        // Top edge
        for (let j = left; j <= right; j++) {
            ring.push([top, j]);
        }

        // Right edge
        for (let i = top + 1; i <= bottom; i++) {
            ring.push([i, right]);
        }

        // Bottom edge
        for (let j = right - 1; j >= left; j--) {
            ring.push([bottom, j]);
        }

        // Left edge
        for (let i = bottom - 1; i > top; i--) {
            ring.push([i, left]);
        }

        let len = ring.length;
        let shift = ((k % len) + len) % len;

        for (let p = 0; p < len; p++) {

            let [i, j] = ring[p];

            let [r, c] = ring[(p + shift) % len];

            result[r][c] = matrix[i][j];
        }

        top++;
        bottom--;
        left++;
        right--;
    }

    return result;
}
```

Positive `k` means clockwise movement in this implementation. Negative `k` means anticlockwise movement.

Any remaining single central row, column or cell is preserved. Some problems define these cases differently, so always read the question's requirements.

**Time:** O(n × m)

**Space:** O(n × m), including the result and temporary ring coordinates.

## **20. Circular Grid Shifting**

A circular grid shift treats the matrix like one continuous 1D array.

Consider:

```
Original matrix:

1  2  3
4  5  6
```

If we shift every element by one position to the right:

```
6  1  2
3  4  5
```

Unlike rotation, the dimensions do not change.

We can convert a 2D position into a 1D index:

```
index = i * m + j;
```

Then calculate its new position:

```
newIndex = (index + k) % (n * m);
```

Convert it back into 2D coordinates:

```
newRow = newIndex / m;  // Integer division
newCol = newIndex % m;
```

### **JavaScript implementation**

```
function shiftGrid(matrix, k) {
    if (!matrix.length || !matrix[0].length) return [];

    let n = matrix.length;
    let m = matrix[0].length;
    let total = n * m;

    k = ((k % total) + total) % total;

    let result = Array.from(
        { length: n },
        () => new Array(m).fill(0)
    );

    for (let i = 0; i < n; i++) {
        for (let j = 0; j < m; j++) {

            let index = i * m + j;
            let newIndex = (index + k) % total;

            let newRow = Math.floor(newIndex / m);
            let newCol = newIndex % m;

            result[newRow][newCol] = matrix[i][j];
        }
    }

    return result;
}
```

This technique is useful for LeetCode 1260 — Shift 2D Grid.

## **21. Determine Whether Two Matrices Match After Rotation**

Suppose we are given two matrices.

```
Matrix A         Matrix B

1  2  3          7  4  1
4  5  6          8  5  2
7  8  9          9  6  3
```

We need to determine whether matrix B can be obtained by rotating matrix A.

The straightforward approach is to compare the target with the four possible orientations of the original matrix.

However, we can also use index transformation directly without creating another rotated matrix.

```
function findRotation(matrix, target) {
    let n = matrix.length;

    // Assumes equal-sized, nonempty square matrices
    let match = [true, true, true, true];

    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {

            let value = matrix[i][j];

            // 0 degrees
            if (value !== target[i][j]) {
                match[0] = false;
            }

            // 90 degrees
            if (value !== target[j][n - 1 - i]) {
                match[1] = false;
            }

            // 180 degrees
            if (value !== target[n - 1 - i][n - 1 - j]) {
                match[2] = false;
            }

            // 270 degrees
            if (value !== target[n - 1 - j][i]) {
                match[3] = false;
            }
        }
    }

    return match.some(value => value);
}
```

**Time:** O(n²)

**Auxiliary space:** O(1)

This demonstrates an important concept: sometimes we only need the rotation formula, not the rotated matrix itself.

# **Part E — Real-World Applications**

## **22. Where Is Matrix Rotation Used?**

**Image processing**

A digital image is a matrix of pixels. Rotating the matrix rotates the image's orientation while preserving pixel values for standard quarter turns.

**Game development**

Games such as Tetris represent pieces as small grids. Rotation helps change the direction of these pieces.

**Machine learning**

Rotated images can be used for data augmentation when the rotation preserves the correct training label.

**Robotics**

Grid-based maps can be rotated to represent a different orientation or coordinate frame.

### **Image processing example**

```
Original pixel matrix       90° clockwise

  0  100  255                50    0
 50  150  200      ──►      150  100
                            200  255
```

The pixel brightness remains unchanged. Only the position of each pixel changes.

### Rotate by any angle with extra space

For a turn such as 80°, a source cell typically lands at a fractional row and column. Treat the input as a sampled image or grid. Choose an output canvas and decide how to obtain a value at each fractional source location.

| Decision | Options and effects |
|---|---|
| Pivot | Use the center for a centered turn. For a different pivot, measure source offsets from that point and specify where it lands in the output. |
| Canvas | Expand the canvas to contain the rotated rectangle, or keep the original size when cropping is allowed. |
| Sampling | Use nearest neighbor for labels or masks. For numeric image intensities, bilinear interpolation blends the four surrounding samples and usually gives smoother edges. |
| Background | Choose a fill value for locations outside the source. Use an explicit label, such as `null`, if zero is valid input data. |

OpenCV documents inverse mapping and interpolation. SciPy documents canvas expansion and boundary modes. [OpenCV geometric transforms](https://docs.opencv.org/4.x/da/d54/group__imgproc__transform.html), [SciPy array rotation](https://docs.scipy.org/doc/scipy/reference/generated/scipy.ndimage.rotate.html)

#### Derive the inverse mapping

1. Place the origin at the center of the grid. Use `x` for the column offset increasing to the right and `y` for the row offset increasing down. Multiply degrees by `π / 180` before calling sine or cosine.
2. For a clockwise turn through angle `θ`, a source offset `(x, y)` moves to `(x cos θ − y sin θ, x sin θ + y cos θ)`. As a direction check, at +90° the rightward offset `(1, 0)` becomes the downward offset `(0, 1)`.
3. For each destination cell, apply the opposite angle to find the source location. This is the [pull approach](#13-two-different-approaches--push-and-pull). Every destination cell gets a decision even if the source is outside the grid.

```text
dx = destinationColumn − (outCols − 1) / 2
dy = destinationRow    − (outRows − 1) / 2

sourceColumn =  dx cos θ + dy sin θ + (cols − 1) / 2
sourceRow    = −dx sin θ + dy cos θ + (rows − 1) / 2
```

The input occupies a rectangle `cols` units wide and `rows` units high when each pixel is a unit square. Project the two side lengths onto each axis and round up for an expanded canvas.

```text
outCols = ceil(cols × |cos θ| + rows × |sin θ|)
outRows = ceil(cols × |sin θ| + rows × |cos θ|)
```

#### JavaScript implementation and 80° dry run

Run this with the [exact `rotateMatrix` function](#16-universal-matrix-rotation-algorithm) above. It assumes dense rectangular arrays. Whole quarter turns use the integer mapping to avoid floating-point drift. Other angles use an expanded canvas and nearest-neighbor sampling. A one-cell grid returns its single sample directly so the change in the output grid cannot drop it.

```javascript
function rotateSampledGrid(matrix, clockwiseDegrees, background = null) {
    if (!Number.isFinite(clockwiseDegrees)) {
        throw new RangeError("The angle must be finite");
    }

    const degrees = clockwiseDegrees % 360;
    if (degrees % 90 === 0) {
        return rotateMatrix(matrix, degrees);
    }

    if (!Array.isArray(matrix)) {
        throw new TypeError("The grid must be an array of rows");
    }
    if (matrix.length === 0) return [];

    const rows = matrix.length;
    const cols = matrix[0]?.length;
    for (const row of matrix) {
        if (!Array.isArray(row) || row.length !== cols) {
            throw new TypeError("The grid must be rectangular");
        }
    }
    if (cols === 0) return [];
    if (rows === 1 && cols === 1) return [[matrix[0][0]]];

    const radians = degrees * (Math.PI / 180);
    const cosine = Math.cos(radians);
    const sine = Math.sin(radians);
    const outCols = Math.ceil(cols * Math.abs(cosine) + rows * Math.abs(sine));
    const outRows = Math.ceil(cols * Math.abs(sine) + rows * Math.abs(cosine));
    const result = Array.from({ length: outRows }, () => Array(outCols).fill(background));

    for (let r = 0; r < outRows; r++) {
        const dy = r - (outRows - 1) / 2;
        for (let c = 0; c < outCols; c++) {
            const dx = c - (outCols - 1) / 2;
            const sourceRow = Math.round(-dx * sine + dy * cosine + (rows - 1) / 2);
            const sourceCol = Math.round(dx * cosine + dy * sine + (cols - 1) / 2);
            if (sourceRow >= 0 && sourceRow < rows && sourceCol >= 0 && sourceCol < cols) {
                result[r][c] = matrix[sourceRow][sourceCol];
            }
        }
    }
    return result;
}
```

For `rotateSampledGrid([[1, 2, 3], [4, 5, 6]], 80, ".")`, the expanded canvas has four rows and three columns. At output cell `[1][1]`, the center-relative offset is `(0, −0.5)`. The inverse mapping gives source coordinates of about `(row 0.413, column 0.508)`. Rounding selects `matrix[0][1]`, so the output value is `2`.

```text
Source       80° clockwise
1  2  3      .  1  .
4  5  6      4  2  .
             .  5  3
             .  6  .
```

For a nonempty grid, row validation and sampling take `O(rows + outRows × outCols)` time. The returned canvas uses `O(outRows × outCols)` storage. The loop uses constant working space beyond that canvas. In C++, use the same inverse equations with `std::cos` and `std::sin`, and use `std::floor(coordinate + 0.5)` if you want the JavaScript example's tie rule.

Try these checks after defining both rotation functions.

```javascript
const assert = require("node:assert/strict");
const grid = [[1, 2, 3], [4, 5, 6]];

assert.deepEqual(rotateSampledGrid(grid, 80, "."), [
    [".", 1, "."],
    [4, 2, "."],
    [".", 5, 3],
    [".", 6, "."]
]);
assert.deepEqual(rotateSampledGrid(grid, -90), [[3, 6], [2, 5], [1, 4]]);
assert.deepEqual(rotateSampledGrid([[0]], 80), [[0]]);
assert.deepEqual(rotateSampledGrid([[], []], 80), []);
assert.throws(() => rotateSampledGrid([[], [1]], 80));
```

#### Practical handoff checklist

- Record the direction, pivot, canvas policy, sampling rule, and background. Check whether your image library uses the same angle sign.
- Use an asymmetric test grid with labeled corners. Check that the sign sends a marker to the expected side and that a fixed canvas crops only where expected.
- Keep the exact mapping for quarter turns. For other angles, output cells can repeat or skip source samples, and consecutive resampling can lose detail. If several turns share a pivot and can be combined, combine their angles and sample once from the original.
- Translate the coordinates to a common pivot before applying the equations to cropped regions or grid overlays. Choose nearest neighbor when interpolated values would create invalid labels.

# **Part F — Edge Cases, Complexity and Debugging**

## **23. Edge Cases — A Complete Guide**

An edge case is a valid input near the boundaries of the problem's constraints.

Many solutions pass normal examples but fail on edge cases. Understanding these cases is essential for interviews and competitive programming.

### **Case 1: Empty matrix**

```
matrix = [];
```

Expected result:

```
[];
```

Without an empty-input check, accessing `matrix[0]` may cause an error.

```
// C++
if (matrix.empty() || matrix[0].empty()) {
    return {};
}
```

```
// JavaScript
if (!matrix.length || !matrix[0].length) {
    return [];
}
```

For these notes, a matrix with zero columns, such as `[[], []]`, also returns `[]`. Follow the problem's own convention if it differs.

### **Case 2: Single-element matrix**

Every exact quarter-turn formula maps `[0][0]` back to `[0][0]`.

### **Case 3: Single-row matrix**

| Input | 90° clockwise | 90° anticlockwise | 180° |
|---|---|---|---|
| `[[1,2,3,4]]` | `[[1],[2],[3],[4]]` | `[[4],[3],[2],[1]]` | `[[4,3,2,1]]` |

Here `n = 1`, so `n - 1 - i` is always zero.

### **Case 4: Single-column matrix**

| Input | 90° clockwise | 90° anticlockwise | 180° |
|---|---|---|---|
| `[[1],[2],[3],[4]]` | `[[4,3,2,1]]` | `[[1,2,3,4]]` | `[[4],[3],[2],[1]]` |

Here `m = 1`. After a 90° rotation, the column becomes a row.

### **Case 5: Odd-sized square matrix**

The center element of an odd-sized square matrix remains at the same position during every standard rotation.

### **Case 6: Even-sized square matrix**

An even-sized square has its center between four cells. A 90°, 180°, or 270° turn moves these cells around that center.

### **Case 7: Duplicate values**

```
Original           90° clockwise

1  1               2  1
2  2      ──►      2  1
```

Duplicate values do not affect rotation because the algorithm works with indices, not values.

### **Case 8: Negative numbers and zeros**

```
Original           90° clockwise

 0  -2              5   0
 5  -9    ──►      -9  -2
```

Negative numbers and zeros are treated like any other element.

Never use a value of zero to determine whether a result cell has been visited.

### **Case 9: Every element is identical**

```
7  7  7             7  7
7  7  7    ──►      7  7
                    7  7
```

Although the values look identical, the matrix dimensions have changed from `2 × 3` to `3 × 2`.

### **Case 10: Invalid rectangular input**

```
matrix = [
    [1, 2, 3],
    [4, 5]
];
```

This is called a ragged or jagged array.

The basic matrix rotation formulas assume equal-length rows. For production code, validate the dimensions or define how missing cells should be handled.

### **Case 11: Very large matrices**

For a matrix containing 10,000 rows and 10,000 columns:

The result has `10,000 × 10,000 = 100,000,000` cells.

If each integer occupies four bytes, the result needs approximately 400 MB for its integer values alone. The original input needs additional memory, and the actual container may introduce further overhead.

This is where memory-efficient algorithms become important.

### **Complete edge-case testing table**

| Input           | 90° CW          | 90° ACW         | 180°            |
| --------------- | --------------- | --------------- | --------------- |
| `[]`            | `[]`            | `[]`            | `[]`            |
| `[[5]]`         | `[[5]]`         | `[[5]]`         | `[[5]]`         |
| `[[1,2]]`       | `[[1],[2]]`     | `[[2],[1]]`     | `[[2,1]]`       |
| `[[1],[2]]`     | `[[2,1]]`       | `[[1,2]]`       | `[[2],[1]]`     |
| `[[1,2],[3,4]]` | `[[3,1],[4,2]]` | `[[2,4],[1,3]]` | `[[4,3],[2,1]]` |
| `[[0,0],[0,0]]` | Unchanged       | Unchanged       | Unchanged       |

## **24. Time and Space Complexity**

### **Time complexity**

We visit every element of the original matrix exactly once.

```
for (int i = 0; i < n; i++) {
    for (int j = 0; j < m; j++) {
        // O(1) operation
    }
}
```

The total number of element visits is `n × m`.

**Time complexity** is `O(n × m)`.

For a square matrix, time is `O(n²)`.

### **Space complexity**

We allocate another matrix containing `n × m` elements.

**Additional result storage** is `O(n × m)`.

For interviews, clearly explain whether output storage is counted in auxiliary space. If the returned output is excluded, the basic rotation algorithm uses O(1) additional working space beyond the output matrix.

## **25. Common Mistakes and How to Fix Them**

### **Mistake 1: Forgetting zero-based indexing**

```
// Incorrect
result[j][n - i] = matrix[i][j];

// Correct
result[j][n - 1 - i] = matrix[i][j];
```

### **Mistake 2: Using incorrect result dimensions**

```
// Incorrect for a rectangular 90° rotation
vector<vector<int>> result(n, vector<int>(m));

// Correct
vector<vector<int>> result(m, vector<int>(n));
```

### **Mistake 3: Using the wrong dimension in the formula**

```
// Incorrect clockwise formula
result[j][m - 1 - i] = matrix[i][j];

// Correct
result[j][n - 1 - i] = matrix[i][j];
```

### **Mistake 4: JavaScript shared array references**

```
// Incorrect
let result = new Array(m).fill(
    new Array(n).fill(0)
);
```

All rows reference the same inner array.

Correct implementation:

```
let result = Array.from(
    { length: m },
    () => new Array(n).fill(0)
);
```

Now each row has its own independent array.

### **Other common mistakes**

| Mistake                                     | Solution                            |
| ------------------------------------------- | ----------------------------------- |
| Modifying the original matrix directly      | Read from input and write to result |
| Using output dimensions in the source loops | Traverse using original `n` and `m` |
| Confusing transpose with rotation           | Remember which index reverses       |
| Ignoring negative modulo                    | Normalize the remainder             |
| Rotating K times unnecessarily              | Reduce K using modulo 4             |
| Testing only square matrices                | Test rectangular matrices           |
| Ignoring in-place requirements              | Read the problem constraints        |
| Accessing an empty matrix                   | Check before reading row zero       |

## **26. How to Test Your Rotation Algorithm**

Do not depend on just one example.

A correct matrix rotation algorithm should satisfy these properties.

```
Rotate 90° CW four times = Original matrix

Rotate 90° CW and then ACW = Original matrix

Rotate 90° CW twice = Rotate 180° once

Rotate 180° twice = Original matrix
```

### **JavaScript test cases**

Run these after defining the universal `rotateMatrix` function.

```
const assert = require("node:assert/strict");

let matrix = [
    [1, 2, 3],
    [4, 5, 6]
];

assert.deepEqual(
    rotateMatrix(matrix, 90),
    [[4, 1], [5, 2], [6, 3]]
);

assert.deepEqual(
    rotateMatrix(matrix, -90),
    [[3, 6], [2, 5], [1, 4]]
);

assert.deepEqual(
    rotateMatrix(matrix, 180),
    [[6, 5, 4], [3, 2, 1]]
);

assert.deepEqual(
    rotateMatrix(rotateMatrix(matrix, 90), -90),
    matrix
);

assert.deepEqual(
    matrix,
    [[1, 2, 3], [4, 5, 6]]
);

assert.deepEqual(rotateMatrix([], 90), []);

assert.throws(() => rotateMatrix(matrix, 45));

assert.throws(() => rotateMatrix([[1, 2], [3]], 90));

console.log("All rotation tests passed!");
```

Round-trip properties are helpful, but they cannot replace tests with known expected outputs. Even an incorrect function that simply returns the original matrix could pass some round-trip tests.

# **Part G — Interview and Exam Preparation**

## **27. Frequently Asked Interview Questions**

| Question                                               | Answer                                                                        |
| ------------------------------------------------------ | ----------------------------------------------------------------------------- |
| What is matrix rotation?                               | Changing element positions according to an angle and direction.               |
| Why do we need extra space?                            | To prevent overwriting unprocessed original values during direct assignment.  |
| Is extra space compulsory?                             | No. In-place algorithms also exist.                                           |
| What is the clockwise rotation formula?                | `(i,j) → (j,n-1-i)`                                                           |
| What is the anticlockwise formula?                     | `(i,j) → (m-1-j,i)`                                                           |
| Why subtract one?                                      | Because indexing starts from zero.                                            |
| Can rectangular matrices be rotated?                   | Yes.                                                                          |
| Does 90° rotation exchange dimensions?                 | Yes.                                                                          |
| Does 180° rotation exchange dimensions?                | No.                                                                           |
| What happens to duplicate values?                      | They are rotated normally.                                                    |
| What happens to the center of an odd square?           | It remains at the same position.                                              |
| What is the difference between transpose and rotation? | Transpose exchanges indices; a quarter turn also reverses one original index. |
| Can we rotate only a selected block?                   | Yes, by using local coordinates and adding offsets.                           |
| Can we find one rotated value in O(1)?                 | Yes, using the pull formula.                                                  |
| Can we improve the space complexity?                   | Yes, for appropriate in-place rotation problems.                              |
| Can we improve the time below O(n × m)?                | Not generally when the complete output must be materialized.                  |
| What if K is extremely large?                          | Reduce the number of quarter turns using modulo 4.                            |
| What if the question asks for 45° rotation?            | Pick a pivot, canvas, sampling rule and background, then inverse-map each output cell. |

### **How to explain the solution during an interview**

> Directly assigning elements to their rotated positions inside the original matrix may overwrite values that we still need. To avoid this problem, I will create a separate result matrix with the required dimensions. Then I will traverse every element of the original matrix and calculate its destination index according to the rotation direction. The solution takes O(n × m) time and O(n × m) additional result storage.

If the interviewer requires in-place rotation, clearly explain that your initial approach does not satisfy that constraint and needs optimization.

### **How to write the answer in an examination**

For a typical five-mark question, include the definition, the need for extra space, the rotation formula, the algorithm, one example, and the time and space complexity.

## **28. Practice Roadmap — Zero to Monster**

### Chapter exercises

- [ ] Rotate a `2 × 2` matrix clockwise, a `3 × 3` matrix anticlockwise, and a `2 × 5` matrix by 180° on paper.
- [ ] Implement the exact rotation in C++ or JavaScript. Include empty, single-cell, single-row, single-column, ragged, and zero-turn cases.
- [ ] Reduce 1,000,003 quarter turns to one mapping. Repeat with −1,000,003.
- [ ] Find one requested output cell using the pull formula. Compare it with the same cell in a fully rotated matrix.
- [ ] Rotate a selected square block in a larger rectangle. Check that all cells outside the block keep their values.
- [ ] Shift the outer boundary by three positions. Check the direction using an asymmetric grid.
- [ ] Reproduce the 80° dry run. Try −80° and explain where the corner labels go.
- [ ] Keep the input canvas size for an oblique turn. Mark which source content gets cropped.

### Online practice

| Problem | Difficulty | Focus |
|---|---|---|
| [867. Transpose Matrix](https://leetcode.com/problems/transpose-matrix/) | Easy | Exchange row and column indices |
| [832. Flipping an Image](https://leetcode.com/problems/flipping-an-image/) | Easy | Reverse each row and invert its binary values |
| [1260. Shift 2D Grid](https://leetcode.com/problems/shift-2d-grid/) | Easy | Wrap a flattened row-major index |
| [1886. Determine Whether Matrix Can Be Obtained By Rotation](https://leetcode.com/problems/determine-whether-matrix-can-be-obtained-by-rotation/) | Easy | Compare the four exact orientations |
| [1914. Cyclically Rotating a Grid](https://leetcode.com/problems/cyclically-rotating-a-grid/) | Medium | Shift each ring anticlockwise. For the clockwise-positive implementation here, pass `-k`. |
| [48. Rotate Image](https://leetcode.com/problems/rotate-image/) | Medium | Derive the 90° clockwise mapping here. The submission requires an in-place algorithm. |

## **29. Chapter Mastery Test**

Test your understanding without looking at the formulas.

1. Why can writing directly to a destination lose an original value?
2. For a `2 × 4` input, where does source cell `[0][3]` land after a clockwise quarter turn? What is the result shape?
3. What does −450° mean under the clockwise-positive convention?
4. Given a 90° clockwise output cell `[r][c]`, which source cell supplies it?
5. Why can an 80° rotation followed by −80° change a raster image?

<details>
<summary>Check your answers</summary>

1. The destination can still contain a source value that a later iteration needs.
2. It moves to `[3][1]` in a `4 × 2` output.
3. It reduces to −90°, equivalent to 270° clockwise.
4. Read `matrix[n - 1 - c][r]`.
5. Each pass samples the image on a new grid. Rounding or interpolation can discard detail, so applying the opposite angle need not recover the original samples.

</details>

# **30. Complete Revision Cheat Sheet**

Consider an original matrix containing `n` rows and `m` columns.

| Rotation        | New row | New column | Result size |
| --------------- | ------- | ---------- | ----------- |
| 0°              | `i`     | `j`        | n × m       |
| 90° CW          | `j`     | `n-1-i`    | m × n       |
| 90° ACW         | `m-1-j` | `i`        | m × n       |
| 180°            | `n-1-i` | `m-1-j`    | n × m       |
| 270° CW         | `m-1-j` | `i`        | m × n       |
| 270° ACW        | `j`     | `n-1-i`    | m × n       |
| 360°            | `i`     | `j`        | n × m       |
| Transpose       | `j`     | `i`        | m × n       |
| Horizontal flip | `i`     | `m-1-j`    | n × m       |
| Vertical flip   | `n-1-i` | `j`        | n × m       |

### **Three most important formulas**

```
// 90° Clockwise
result[j][n - 1 - i] = matrix[i][j];

// 90° Anticlockwise
result[m - 1 - j][i] = matrix[i][j];

// 180° Rotation
result[n - 1 - i][m - 1 - j] = matrix[i][j];
```

### **Universal problem-solving pattern**

1. Identify what moves, then confirm the direction, angle, and output shape.
2. Validate the input and handle the base cases before reading a cell.
3. For quarter turns, derive an integer destination from the two axes. For other angles, choose how the destination samples the source.
4. Allocate the output, apply the mapping, and test a non-square example with distinct values.

# **Final Chapter Summary**

2D array rotation using extra space is a technique in which we create another matrix and safely store each original element at its new rotated position.

We have learned how to derive rotation formulas, handle square and rectangular matrices, solve multiple rotation problems, recognize different matrix transformation patterns, handle edge cases and apply rotation techniques to advanced DSA problems.

The most important lesson is:

**Same traversal + different index transformation = different matrix rotation.**

For a non-quarter turn, the pivot, canvas, sampling, and background are part of the algorithm. Use the worked 80° example to check those choices before adapting the method to another grid.

# **Coming Next — Chapter 02**

## **2D Array Rotation Without Extra Space (In-Place Rotation)**

In the next chapter, we will cover matrix transposition, row and column reversal, safe swapping, four-way rotation, layer-by-layer rotation, and the optimized solution for LeetCode 48.

| Complexity         | Chapter 01: Extra space | Chapter 02: In-place (square matrix) |
| ------------------ | ----------------------- | ------------------------------------ |
| Time               | O(n²)                   | O(n²)                                |
| Additional storage | O(n²)                   | O(1)                                 |
| Separate matrix    | Required                | Not required                         |

Our next objective is to learn how to perform rotation without losing any original data and without allocating another full-size matrix.
