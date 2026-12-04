# Intuition

The problem requires us to return all the elements of a given 2D matrix in clockwise spiral order.



The first observation is that spiral traversal consists of four directions that repeat until every element has been visited:

1. Left → Right
2. Top → Bottom
3. Right → Left
4. Bottom → Top



Instead of maintaining an additional visited matrix to keep track of already visited elements, we can use four boundary variables:

- `Top` — Represents the starting row.
- `Bottom` — Represents the exclusive ending row.
- `Left` — Represents the starting column.
- `Right` — Represents the exclusive ending column.


![Screenshot_20261204_094925.png](https://assets.leetcode.com/users/images/49192cf5-f019-4e43-ae6e-6a19279cc412_1796358041.6757255.png)

After completing each directional traversal, we shrink the corresponding boundary to exclude the already visited row or column.

For example:

- After traversing the top row, increment `Top`.
- After traversing the rightmost column, decrement `Right`.
- After traversing the bottom row, decrement `Bottom`.
- After traversing the leftmost column, increment `Left`.

By continuously shrinking these boundaries, we can traverse the entire matrix without visiting any element more than once.

This approach is known as the **Boundary Shrinking Approach**.

---

# Algorithm Flowchart

![Screenshot_20261204_101705.png](https://assets.leetcode.com/users/images/aa3b6b45-f1bf-474e-891f-7b3bee8512a7_1796359691.7839496.png)




# Approach




## Step 1: Calculate the Matrix Dimensions

First, calculate the total number of rows and columns in the given matrix.

```javascript
let row = matrix.length;
let col = matrix[0].length;
```

Here:

- `row` represents the number of rows.
- `col` represents the number of columns.

---

![Screenshot_20261204_095534.png](https://assets.leetcode.com/users/images/1152ef6c-7ef6-41a8-b4c3-1087ba44c7d4_1796358396.9139187.png)

## Step 2: Initialize Four Boundaries

```javascript
let Left = 0;
let Top = 0;
let Bottom = row;
let Right = col;
```

![Screenshot_20261204_095637.png](https://assets.leetcode.com/users/images/4962df6a-5d7d-40cc-9de4-e831959cdd8e_1796358474.1800716.png)


| Boundary | Initial Value | Description |
|----------|---------------|-------------|
| Top | 0 | Starting row |
| Bottom | row | Exclusive ending row |
| Left | 0 | Starting column |
| Right | col | Exclusive ending column |

We are using exclusive upper boundaries for `Bottom` and `Right`.

Therefore:

- Last valid row index = `Bottom - 1`
- Last valid column index = `Right - 1`

Initialize an empty array to store the result.

```javascript
let arr = [];
```

---

## Step 3: Define the While Loop Condition

```javascript
while (Top < Bottom && Left < Right)
```

The while loop continues as long as both an unvisited row and an unvisited column exist.

- `Top < Bottom` ensures that rows are still available.
- `Left < Right` ensures that columns are still available.

If either condition becomes false, the remaining unvisited region is empty, and the traversal terminates.

---

## Step 4: Traverse from Left to Right

![Screenshot_20261204_100427.png](https://assets.leetcode.com/users/images/1262f716-d84f-437d-a5ab-af9409c5523a_1796358968.2511408.png)


```javascript
for (let i = Left; i < Right; i++) {
    arr.push(matrix[Top][i]);
}

Top++;
```

In this traversal:

- The row index remains fixed at `Top`.
- The column index moves from `Left` to `Right - 1`.

We collect all the elements of the current top row.

After completing the traversal, increment `Top` to exclude the visited row.

---

## Step 5: Traverse from Top to Bottom

![Screenshot_20261204_100534.png](https://assets.leetcode.com/users/images/8c86164b-8d09-4102-8a8c-438ff4d45e09_1796359000.6425393.png)


```javascript
for (let i = Top; i < Bottom; i++) {
    arr.push(matrix[i][Right - 1]);
}

Right--;
```

In this traversal:

- The row index moves from `Top` to `Bottom - 1`.
- The column index remains fixed at `Right - 1`.

We collect all the remaining elements of the rightmost column.

After completing the traversal, decrement `Right` to exclude the visited column.

---

## Step 6: Traverse from Right to Left

![Screenshot_20261204_100728.png](https://assets.leetcode.com/users/images/7475fa49-41fa-49d6-89fb-0fd8951134d0_1796359114.1403484.png)


```javascript
if (Top < Bottom) {

    for (let i = Right - 1; i >= Left; i--) {
        arr.push(matrix[Bottom - 1][i]);
    }

    Bottom--;
}
```

Before performing this traversal, check whether an unvisited row still exists.

In this traversal:

- The row index remains fixed at `Bottom - 1`.
- The column index moves backward from `Right - 1` to `Left`.

We collect the remaining elements of the bottom row in reverse order.

After completing the traversal, decrement `Bottom` to exclude the visited row.

The condition `Top < Bottom` prevents duplicate elements when only one row remains at the beginning of an iteration.

---

## Step 7: Traverse from Bottom to Top

![Screenshot_20261204_100959.png](https://assets.leetcode.com/users/images/3ccec289-2c39-439c-a55a-fa24477a774e_1796359267.43603.png)


```javascript
if (Left < Right) {

    for (let i = Bottom - 1; i >= Top; i--) {
        arr.push(matrix[i][Left]);
    }

    Left++;
}
```

Before performing this traversal, check whether an unvisited column still exists.

In this traversal:

- The column index remains fixed at `Left`.
- The row index moves backward from `Bottom - 1` to `Top`.

We collect the remaining elements of the leftmost column in reverse order.

After completing the traversal, increment `Left` to exclude the visited column.

The condition `Left < Right` prevents duplicate elements when only one column remains at the beginning of an iteration.

---

## Step 8: Return the Result

Repeat all four directional traversals until the while loop condition becomes false.

Finally, return the result array.

```javascript
return arr;
```

---

# Boundary Shrinking Pattern

| Direction | Fixed Index | Changing Index | Boundary Update |
|-----------|-------------|----------------|-----------------|
| Left → Right | Top | Column | Top++ |
| Top → Bottom | Right - 1 | Row | Right-- |
| Right → Left | Bottom - 1 | Column | Bottom-- |
| Bottom → Top | Left | Row | Left++ |

---

# Dry Run

## Example

**Input:**

```javascript
matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];
```

![Screenshot_20261204_102256.png](https://assets.leetcode.com/users/images/d405cddb-b5c9-4261-8959-8565c6cce235_1796360055.3641517.png)



**Expected Output:**

```javascript
[1, 2, 3, 6, 9, 8, 7, 4, 5]
```

## Initial State

```text
          Columns
          0   1   2
        +---+---+---+
Row 0   | 1 | 2 | 3 |
        +---+---+---+
Row 1   | 4 | 5 | 6 |
        +---+---+---+
Row 2   | 7 | 8 | 9 |
        +---+---+---+
```

```text
row = 3
col = 3

Top    = 0
Bottom = 3
Left   = 0
Right  = 3

arr = []
```

---

## Iteration 1

### While Loop Condition

![Screenshot_20261204_102402.png](https://assets.leetcode.com/users/images/07ba0ede-5d97-451a-91c9-328ce524b1f4_1796360117.9266632.png)


```text
Top < Bottom && Left < Right

0 < 3 && 0 < 3

true && true = true
```

Enter the while loop.

### Traversal 1: Left → Right

```text
 1 → 2 → 3
 4   5   6
 7   8   9
```

The row index remains fixed at `Top = 0`.

| i | Matrix Access | Element | Result Array |
|---|---------------|---------|--------------|
| 0 | matrix[0][0] | 1 | [1] |
| 1 | matrix[0][1] | 2 | [1,2] |
| 2 | matrix[0][2] | 3 | [1,2,3] |

Update the boundary:

```text
Top++ = 1

arr = [1, 2, 3]
```

Remaining unvisited elements:

```text
 X   X   X
 4   5   6
 7   8   9
```

---

### Traversal 2: Top → Bottom

![Screenshot_20261204_102523.png](https://assets.leetcode.com/users/images/7b5ba64a-8130-46e1-8fa7-6da4d2158868_1796360190.3972056.png)


```text
 X   X   X
 4   5   6
         ↓
 7   8   9
```

The column index remains fixed at:

```text
Right - 1 = 3 - 1 = 2
```

| i | Matrix Access | Element | Result Array |
|---|---------------|---------|--------------|
| 1 | matrix[1][2] | 6 | [1,2,3,6] |
| 2 | matrix[2][2] | 9 | [1,2,3,6,9] |

Update the boundary:

```text
Right-- = 2

arr = [1, 2, 3, 6, 9]
```

Remaining unvisited elements:

```text
 X   X   X
 4   5   X
 7   8   X
```

---

### Traversal 3: Right → Left

![Screenshot_20261204_102728.png](https://assets.leetcode.com/users/images/6ab62d73-74fe-4489-91ef-120d15359e48_1796360316.1606617.png)


Check the condition:

```text
Top < Bottom

1 < 3 = true
```

```text
 X   X   X
 4   5   X
 7 ← 8   X
```

The row index remains fixed at:

```text
Bottom - 1 = 3 - 1 = 2
```

| i | Matrix Access | Element | Result Array |
|---|---------------|---------|--------------|
| 1 | matrix[2][1] | 8 | [1,2,3,6,9,8] |
| 0 | matrix[2][0] | 7 | [1,2,3,6,9,8,7] |

Update the boundary:

```text
Bottom-- = 2

arr = [1, 2, 3, 6, 9, 8, 7]
```

Remaining unvisited elements:

```text
 X   X   X
 4   5   X
 X   X   X
```

---

### Traversal 4: Bottom → Top

![Screenshot_20261204_102806.png](https://assets.leetcode.com/users/images/f29b5885-1a52-4e70-9011-1a8c7c253e57_1796360353.9606185.png)


Check the condition:

```text
Left < Right

0 < 2 = true
```

The column index remains fixed at `Left = 0`.

| i | Matrix Access | Element | Result Array |
|---|---------------|---------|--------------|
| 1 | matrix[1][0] | 4 | [1,2,3,6,9,8,7,4] |

Update the boundary:

```text
Left++ = 1

arr = [1, 2, 3, 6, 9, 8, 7, 4]
```

Remaining unvisited elements:

```text
 X   X   X
 X   5   X
 X   X   X
```

### Boundaries After Iteration 1

![Screenshot_20261204_102846.png](https://assets.leetcode.com/users/images/500898f8-033e-4afa-8a11-f7fa097ea252_1796360413.0676.png)


```text
Top    = 1
Bottom = 2
Left   = 1
Right  = 2
```

Only the center element remains unvisited.

---

## Iteration 2

### While Loop Condition

```text
Top < Bottom && Left < Right

1 < 2 && 1 < 2

true && true = true
```

### Traversal 1: Left → Right

Access the remaining element.

```text
matrix[1][1] = 5
```

```text
arr = [1, 2, 3, 6, 9, 8, 7, 4, 5]

Top++ = 2
```

### Traversal 2: Top → Bottom

The loop condition becomes:

```text
i < Bottom

2 < 2 = false
```

No element is added.

```text
Right-- = 1
```

### Traversal 3: Right → Left

```text
Top < Bottom

2 < 2 = false
```

Skip this traversal.

### Traversal 4: Bottom → Top

```text
Left < Right

1 < 1 = false
```

Skip this traversal.

---

## Final While Loop Condition

```text
Top < Bottom && Left < Right

2 < 2 && 1 < 1

false && false = false
```

The while loop terminates because all elements have been visited.

**Final Output:**

```javascript
[1, 2, 3, 6, 9, 8, 7, 4, 5]
```

---

# Why Do We Need Additional Boundary Checks?



The while loop checks the boundaries at the beginning of each iteration.

However, the boundaries change after every directional traversal. Therefore, a valid unvisited region at the beginning of an iteration may become empty before all four traversals are completed.

## Case 1: Single Row Matrix

```javascript
matrix = [[1, 2, 3, 4]];
```

![Screenshot_20261204_103118.png](https://assets.leetcode.com/users/images/e05de7e2-7167-4e9c-ab48-f001c872d41b_1796360611.119362.png)


After the Left → Right traversal:

```text
arr = [1, 2, 3, 4]

Top = 1
Bottom = 1
```

Without checking `Top < Bottom`, the Right → Left traversal could visit already processed elements.

## Case 2: Single Column Matrix

```javascript
matrix = [
    [1],
    [2],
    [3],
    [4]
];
```

![Screenshot_20261204_103344.png](https://assets.leetcode.com/users/images/2c30e79e-cd32-4bc8-b415-18f25dda6001_1796360691.1229794.png)


After processing the top element and the remaining rightmost column:

```text
arr = [1, 2, 3, 4]

Left = 0
Right = 0
```

Without checking `Left < Right`, the Bottom → Top traversal could visit already processed elements.

These additional conditions ensure that each element is visited exactly once.

---

# Complexity

- **Time complexity:**

$$O(m \times n)$$

Where:

- `m` is the number of rows.
- `n` is the number of columns.

Every element of the matrix is visited exactly once.

Although there are four `for` loops inside a `while` loop, these loops do not repeatedly traverse the entire matrix.

After each traversal, the corresponding boundary shrinks, reducing the remaining search space.

Since there are a total of `m × n` elements, the overall time complexity is:

$$O(m \times n)$$

- **Auxiliary space complexity:**

$$O(1)$$

We only use a constant number of variables:

- `Top`
- `Bottom`
- `Left`
- `Right`
- `row`
- `col`
- Loop counter

No additional visited matrix or recursive stack is required.

Therefore, the auxiliary space complexity is constant.

- **Output space complexity:**

$$O(m \times n)$$

The result array stores all `m × n` elements of the matrix.

Therefore:

- Auxiliary space excluding the output: `O(1)`
- Space including the output array: `O(m × n)`

---

# Code

```javascript []
/**
 * @param {number[][]} matrix
 * @return {number[]}
 */

var spiralOrder = function(matrix) {

    let row = matrix.length;
    let col = matrix[0].length;

    let Left = 0;
    let Top = 0;
    let Bottom = row;
    let Right = col;

    let arr = [];

    while (Top < Bottom && Left < Right) {

        // 1. Left --> Right
        for (let i = Left; i < Right; i++) {
            arr.push(matrix[Top][i]);
        }

        Top++;

        // 2. Top --> Bottom
        for (let i = Top; i < Bottom; i++) {
            arr.push(matrix[i][Right - 1]);
        }

        Right--;

        // 3. Right --> Left
        if (Top < Bottom) {

            for (let i = Right - 1; i >= Left; i--) {
                arr.push(matrix[Bottom - 1][i]);
            }

            Bottom--;
        }

        // 4. Bottom --> Top
        if (Left < Right) {

            for (let i = Bottom - 1; i >= Top; i--) {
                arr.push(matrix[i][Left]);
            }

            Left++;
        }
    }

    return arr;
};
```

---

# Edge Cases

| Input | Expected Output | Scenario |
|-------|-----------------|----------|
| `[[1]]` | `[1]` | Single element |
| `[[1,2,3,4]]` | `[1,2,3,4]` | Single row |
| `[[1],[2],[3]]` | `[1,2,3]` | Single column |
| `[[1,2],[3,4]]` | `[1,2,4,3]` | Square matrix |
| `[[1,2,3],[4,5,6]]` | `[1,2,3,6,5,4]` | Rectangular matrix |
| `[[1,2],[3,4],[5,6]]` | `[1,2,4,6,5,3]` | More rows than columns |

The solution assumes a non-empty rectangular matrix, as guaranteed by the problem constraints.

---

# Why Is This Approach Optimal?

- Every element is visited exactly once.
- No additional visited matrix is required.
- No sorting or recursion is required.
- The original matrix is not modified.
- It works for both square and rectangular matrices.
- It handles single-row and single-column edge cases.
- It achieves constant auxiliary space complexity.

Since the problem requires returning every matrix element, any solution must process at least `m × n` elements.

Therefore, O(m × n) time complexity is optimal.

