[Problem statement](../Questions.md)

[JavaScript implementation](../code/index.js)

# Intuition

Pascal's Triangle is a triangular arrangement of numbers where:

- Every row starts and ends with `1`.
- Every intermediate element is calculated by adding two adjacent elements from the previous row.
- The `i-th` row contains exactly `i + 1` elements (using 0-based indexing).

For example, when `numRows = 5`:

```text
                    1
                 1     1
              1     2     1
           1     3     3     1
        1     4     6     4     1
```

Let's understand how the intermediate elements are generated:


![Screenshot_20261208_114555.png](https://assets.leetcode.com/users/images/1af69107-4fb7-4778-9c45-af300f7d647f_1796710638.6932003.png)


Instead of calculating every element independently, we can reuse the previously generated row to construct the current row.

To access two adjacent elements efficiently, we use two same-direction pointers:

- `P1` starts at index `0`.
- `P2` starts at index `1`.
- Both pointers move forward together after calculating an intermediate element.

The distance between the two pointers always remains `1`.

```text
Index:       0       1       2       3
          +-------+-------+-------+-------+
prevRow = |   1   |   3   |   3   |   1   |
          +-------+-------+-------+-------+
              ^       ^
              P1      P2

              1 + 3 = 4
```




Since we reuse previously calculated results to generate new results, this also follows the **Bottom-Up Dynamic Programming** approach.

The main idea is to combine:

- Jagged Arrays
- Same-Direction Two Pointers
- Fixed-Gap Pointer Technique
- Bottom-Up Dynamic Programming
- Boundary Element Handling

# Approach

## Step 1: Initialize the Result Array

Create an empty array to store all the generated rows.

```javascript
let result = [];
```

Since every row contains a different number of elements, we use a jagged array instead of a fixed-size rectangular matrix.

```text
Row 0:  [1]
Row 1:  [1, 1]
Row 2:  [1, 2, 1]
Row 3:  [1, 3, 3, 1]
Row 4:  [1, 4, 6, 4, 1]
```

Unlike a rectangular matrix, a jagged array allows each row to have a different length.

This ensures that we store only the required elements without allocating unnecessary matrix cells.

## Step 2: Iterate Through Every Row

Use an outer loop to generate `numRows` rows.

```javascript
for (let i = 0; i < numRows; i++)
```

Here, `i` represents the index of the current row.

For every iteration, initialize an empty row:

```javascript
let row = [];
```

Also initialize two pointers:

```javascript
let P1 = 0;
let P2 = 1;
```

These pointers will be used to access adjacent elements from the previous row whenever an intermediate element needs to be calculated.

Both pointers are reset for every new row.

## Step 3: Iterate Through the Elements of the Current Row

The `i-th` row contains exactly `i + 1` elements.

Therefore, the inner loop runs from `0` to `i` inclusive.

```javascript
for (let j = 0; j <= i; j++)
```

| Row Index (`i`) | Total Elements | Column Range (`j`) |
|-----------------|----------------|--------------------|
| 0 | 1 | 0 |
| 1 | 2 | 0 to 1 |
| 2 | 3 | 0 to 2 |
| 3 | 4 | 0 to 3 |
| 4 | 5 | 0 to 4 |

Here:

- `i` represents the current row.
- `j` represents the current column.

## Step 4: Handle Boundary Elements

The first and last elements of every row in Pascal's Triangle are always `1`.

```javascript
if (j === 0 || j === i) {
    row.push(1);
}
```

The condition checks:

- `j === 0`: First element of the row.
- `j === i`: Last element of the row.

```text
Index:      0     1     2     3     4
         +-----+-----+-----+-----+-----+
Row:     |  1  |  ?  |  ?  |  ?  |  1  |
         +-----+-----+-----+-----+-----+
            ^                       ^
         First                     Last
```

This condition also handles the first row safely because it does not attempt to access a previous row when one does not exist.

## Step 5: Calculate Intermediate Elements

For non-boundary elements, retrieve the previous row.

```javascript
let prevRow = result[i - 1];
```

Now calculate the sum of the two adjacent elements using `P1` and `P2`.

```javascript
row.push(prevRow[P1] + prevRow[P2]);
```

After inserting the calculated value, move both pointers forward.

```javascript
P1++;
P2++;
```

### Pointer Movement

Consider the previous row:

```text
prevRow = [1, 3, 3, 1]
```

First intermediate element:

```text
Index:       0       1       2       3
          +-------+-------+-------+-------+
prevRow = |   1   |   3   |   3   |   1   |
          +-------+-------+-------+-------+
              ^       ^
              P1      P2

              1 + 3 = 4

Current Row: [1, 4]
```

Second intermediate element:

```text
Index:       0       1       2       3
          +-------+-------+-------+-------+
prevRow = |   1   |   3   |   3   |   1   |
          +-------+-------+-------+-------+
                      ^       ^
                      P1      P2

                      3 + 3 = 6

Current Row: [1, 4, 6]
```

Third intermediate element:

```text
Index:       0       1       2       3
          +-------+-------+-------+-------+
prevRow = |   1   |   3   |   3   |   1   |
          +-------+-------+-------+-------+
                              ^       ^
                              P1      P2

                              3 + 1 = 4

Current Row: [1, 4, 6, 4]
```

Finally, insert the last boundary element.

```text
Current Row: [1, 4, 6, 4, 1]
```

Both pointers move in the same direction while maintaining a fixed gap of one position.

## Step 6: Store the Generated Row

After generating all the elements of the current row, append it to the result array.

```javascript
result.push(row);
```

The newly generated row will become the previous row for the next iteration.

```text
Before Insertion:

result = [
    [1],
    [1, 1],
    [1, 2, 1]
]

Current Row:

row = [1, 3, 3, 1]

After Insertion:

result = [
    [1],
    [1, 1],
    [1, 2, 1],
    [1, 3, 3, 1]
]
```

## Step 7: Return the Result

Once all the rows have been generated, return the complete Pascal's Triangle.

```javascript
return result;
```

# Dry Run

## Input

```javascript
numRows = 5
```

Initial state:

```text
result = []
```

## Iteration 1: Generate Row 0

```text
i = 0

row = []
P1 = 0
P2 = 1
```

The inner loop executes only once.

| j | Condition | Operation | Current Row |
|---|-----------|-----------|-------------|
| 0 | First and last element | Insert 1 | [1] |

Since this is a boundary element, we do not access the previous row.

```text
row = [1]
```

Append the row to the result.

```text
result = [
    [1]
]
```

## Iteration 2: Generate Row 1

```text
i = 1

row = []
P1 = 0
P2 = 1
```

The inner loop executes twice.

| j | Condition | Operation | Current Row |
|---|-----------|-----------|-------------|
| 0 | First element | Insert 1 | [1] |
| 1 | Last element | Insert 1 | [1, 1] |

There are no intermediate elements in this row.

```text
          1
        1   1
```

Append the generated row.

```text
result = [
    [1],
    [1, 1]
]
```

## Iteration 3: Generate Row 2

```text
i = 2

row = []
P1 = 0
P2 = 1

prevRow = [1, 1]
```

### When j = 0

The current element is the first element.

```text
row = [1]
```

### When j = 1

The current element is an intermediate element.

```text
Index:       0       1
          +-------+-------+
prevRow = |   1   |   1   |
          +-------+-------+
              ^       ^
              P1      P2

prevRow[P1] + prevRow[P2]

= 1 + 1
= 2
```

Insert `2` and move both pointers forward.

```text
row = [1, 2]

P1 = 1
P2 = 2
```

### When j = 2

The current element is the last element.

```text
row = [1, 2, 1]
```

### Iteration Summary

| j | P1 Before | P2 Before | Operation | Current Row |
|---|-----------|-----------|-----------|-------------|
| 0 | 0 | 1 | Insert 1 | [1] |
| 1 | 0 | 1 | 1 + 1 = 2 | [1, 2] |
| 2 | 1 | 2 | Insert 1 | [1, 2, 1] |

Append the generated row.

```text
result = [
    [1],
    [1, 1],
    [1, 2, 1]
]
```

## Iteration 4: Generate Row 3

```text
i = 3

row = []
P1 = 0
P2 = 1

prevRow = [1, 2, 1]
```

### When j = 0

Insert the first boundary element.

```text
row = [1]
```

### When j = 1

```text
Index:       0       1       2
          +-------+-------+-------+
prevRow = |   1   |   2   |   1   |
          +-------+-------+-------+
              ^       ^
              P1      P2

1 + 2 = 3
```

```text
row = [1, 3]

P1 = 1
P2 = 2
```

### When j = 2

```text
Index:       0       1       2
          +-------+-------+-------+
prevRow = |   1   |   2   |   1   |
          +-------+-------+-------+
                      ^       ^
                      P1      P2

2 + 1 = 3
```

```text
row = [1, 3, 3]

P1 = 2
P2 = 3
```

### When j = 3

Insert the last boundary element.

```text
row = [1, 3, 3, 1]
```

### Iteration Summary

| j | P1 Before | P2 Before | Operation | Current Row |
|---|-----------|-----------|-----------|-------------|
| 0 | 0 | 1 | Insert 1 | [1] |
| 1 | 0 | 1 | 1 + 2 = 3 | [1, 3] |
| 2 | 1 | 2 | 2 + 1 = 3 | [1, 3, 3] |
| 3 | 2 | 3 | Insert 1 | [1, 3, 3, 1] |

Append the generated row.

```text
result = [
    [1],
    [1, 1],
    [1, 2, 1],
    [1, 3, 3, 1]
]
```

## Iteration 5: Generate Row 4

```text
i = 4

row = []
P1 = 0
P2 = 1

prevRow = [1, 3, 3, 1]
```

### When j = 0

Insert the first boundary element.

```text
row = [1]
```

### When j = 1

```text
Index:       0       1       2       3
          +-------+-------+-------+-------+
prevRow = |   1   |   3   |   3   |   1   |
          +-------+-------+-------+-------+
              ^       ^
              P1      P2

1 + 3 = 4
```

```text
row = [1, 4]

P1 = 1
P2 = 2
```

### When j = 2

```text
Index:       0       1       2       3
          +-------+-------+-------+-------+
prevRow = |   1   |   3   |   3   |   1   |
          +-------+-------+-------+-------+
                      ^       ^
                      P1      P2

3 + 3 = 6
```

```text
row = [1, 4, 6]

P1 = 2
P2 = 3
```

### When j = 3

```text
Index:       0       1       2       3
          +-------+-------+-------+-------+
prevRow = |   1   |   3   |   3   |   1   |
          +-------+-------+-------+-------+
                              ^       ^
                              P1      P2

3 + 1 = 4
```

```text
row = [1, 4, 6, 4]

P1 = 3
P2 = 4
```

### When j = 4

Insert the last boundary element.

```text
row = [1, 4, 6, 4, 1]
```

### Iteration Summary

| j | P1 Before | P2 Before | Operation | Current Row |
|---|-----------|-----------|-----------|-------------|
| 0 | 0 | 1 | Insert 1 | [1] |
| 1 | 0 | 1 | 1 + 3 = 4 | [1, 4] |
| 2 | 1 | 2 | 3 + 3 = 6 | [1, 4, 6] |
| 3 | 2 | 3 | 3 + 1 = 4 | [1, 4, 6, 4] |
| 4 | 3 | 4 | Insert 1 | [1, 4, 6, 4, 1] |

Append the generated row.

## Final Output

```javascript
[
    [1],
    [1, 1],
    [1, 2, 1],
    [1, 3, 3, 1],
    [1, 4, 6, 4, 1]
]
```

Final visualization:

```text
                    1
                 1     1
              1     2     1
           1     3     3     1
        1     4     6     4     1
```

# Why Does This Approach Work?

Pascal's Triangle follows a recurrence relationship.

For every intermediate element:

$$
result[i][j] = result[i-1][j-1] + result[i-1][j]
$$

For boundary elements:

$$
result[i][0] = result[i][i] = 1
$$

Our two pointers maintain the following relationship whenever
an intermediate element is calculated:

$$
P1 = j-1
$$

$$
P2 = j
$$

Therefore:

```javascript
prevRow[P1] + prevRow[P2]
```

is equivalent to:

```javascript
prevRow[j - 1] + prevRow[j]
```

The algorithm correctly generates every element because:

1. The first row is correctly initialized with `1`.
2. Every row starts and ends with `1`.
3. Every intermediate element is calculated using two adjacent
   elements from the correctly generated previous row.
4. Both pointers move together, ensuring that every required
   adjacent pair is processed exactly once.

Since every row is generated correctly using the previous row,
the complete Pascal's Triangle is also generated correctly.

# Complexity

Let `n` represent the number of rows (`numRows`).

## Time Complexity

- Time complexity: $$O(n^2)$$

The outer loop executes `n` times.

However, the inner loop does not execute `n` times for every row.

Instead:

```text
Row 0     -> 1 element
Row 1     -> 2 elements
Row 2     -> 3 elements
Row 3     -> 4 elements
Row 4     -> 5 elements
...
Row n - 1 -> n elements
```

The total number of iterations is:

$$
T(n) = 1 + 2 + 3 + \cdots + n
$$

Using the arithmetic series formula:

$$
T(n) = \frac{n(n+1)}{2}
$$

Expanding the expression:

$$
T(n) = \frac{n^2+n}{2}
$$

Ignoring constant factors and lower-order terms:

$$
T(n) = O(n^2)
$$

Each element requires constant-time operations, including
accessing previous elements, addition, and amortized array insertion.

Therefore, the overall time complexity is:

$$
O(n^2)
$$

## Space Complexity

- Space complexity: $$O(n^2)$$

The result array stores all the generated rows.

```text
Row 0:     1 element
Row 1:     2 elements
Row 2:     3 elements
...
Row n - 1: n elements
```

The total number of stored elements is:

$$
\frac{n(n+1)}{2}
$$

Therefore, the output space complexity is:

$$
O(n^2)
$$

## Auxiliary Space Complexity

- Auxiliary space complexity: $$O(1)$$

Excluding the output storage, we only use a constant number
of additional variables:

- `i`
- `j`
- `P1`
- `P2`
- `prevRow` reference

The current row is constructed directly as part of the required output.

Also, `prevRow` references an existing array rather than
creating a new copy of it.

| Complexity | Value |
|------------|-------|
| Time Complexity | O(n²) |
| Output Space | O(n²) |
| Auxiliary Space | O(1) |

# Edge Cases

## Case 1: Only One Row

```javascript
Input: numRows = 1

Output: [[1]]
```

The first element is also the last element.

The boundary condition handles it directly without accessing
a nonexistent previous row.

## Case 2: Two Rows

```javascript
Input: numRows = 2

Output: [[1], [1, 1]]
```

Both rows contain only boundary elements.

No intermediate calculation is required.

## Case 3: Three Rows

```javascript
Input: numRows = 3

Output: [[1], [1, 1], [1, 2, 1]]
```

This is the first case where two adjacent elements from the
previous row must be added.

## Case 4: Zero Rows (Outside Problem Constraints)

```javascript
Input: numRows = 0

Output: []
```

The outer loop does not execute, and the empty result array
is returned.

# Interview Insights

## 1. Which DSA Pattern Is Used?

The solution primarily uses bottom-up dynamic programming
to construct Pascal's Triangle.

It also uses the same-direction fixed-gap two-pointer
technique to access adjacent elements.

## 2. Why Is This Dynamic Programming?

Each current row depends on previously calculated results.

Instead of recalculating those values independently,
we store them and reuse them.

This is a tabulation-style or bottom-up DP approach.

## 3. Why Are Both Pointers Moving Together?

Every intermediate element depends on two adjacent
elements from the previous row.

Moving both pointers forward maintains their fixed gap.

```text
(P1, P2)

(0, 1) -> (1, 2) -> (2, 3) -> ...
```

This ensures that all required adjacent pairs are processed.

## 4. Why Are the Pointers Reset for Every Row?

Every new row must begin its intermediate calculations
from the first adjacent pair of its previous row.

Therefore, both pointers must be initialized again for
every outer-loop iteration.

## 5. Are Two Pointers Necessary?

No.

We can directly use the current column index to access
the required elements.

```javascript
row.push(prevRow[j - 1] + prevRow[j]);
```

However, the explicit two-pointer approach is also correct
and demonstrates the fixed-gap pointer technique.

Both approaches have the same time and space complexity.

## 6. Why Use a Jagged Array Instead of a Rectangular Matrix?

Every row contains a different number of elements.

A rectangular matrix of size `n × n` would allocate
unnecessary cells.

A jagged array stores only the required elements.

```text
Rectangular Matrix:

[1, 0, 0, 0, 0]
[1, 1, 0, 0, 0]
[1, 2, 1, 0, 0]
[1, 3, 3, 1, 0]
[1, 4, 6, 4, 1]

Total allocated cells = 25


Jagged Array:

[1]
[1, 1]
[1, 2, 1]
[1, 3, 3, 1]
[1, 4, 6, 4, 1]

Total stored elements = 15
```

## 7. Can We Improve the Time Complexity?

Not asymptotically for this problem.

The problem requires returning every element of
Pascal's Triangle.

Since the triangle contains:

$$
\frac{n(n+1)}{2}
$$

elements, any solution must generate at least that
many values.

Therefore, the time complexity has a lower bound of:

$$
\Omega(n^2)
$$

Our approach achieves:

$$
\Theta(n^2)
$$

Hence, this solution is asymptotically optimal.

## 8. Can We Reduce the Space Complexity?

We cannot reduce the total output space below `O(n²)`
because the problem requires returning the complete triangle.

However, if the problem asked for only a particular row,
we could generate it using a different approach with
`O(n)` space.

# Pattern Recognition

| DSA Concept | Application |
|-------------|-------------|
| Arrays | Stores individual rows |
| Two-Dimensional Arrays | Stores the complete triangle |
| Jagged Arrays | Supports variable-length rows |
| Nested Loops | Generates rows and columns |
| Same-Direction Two Pointers | Processes adjacent elements |
| Fixed-Gap Pointers | Maintains a pointer gap of one |
| Dynamic Programming | Reuses previously calculated results |
| Bottom-Up Tabulation | Builds the solution row by row |
| Boundary Handling | Handles the first and last elements |

# Code

```javascript []
/**
 * @param {number} numRows
 * @return {number[][]}
 */
var generate = function (numRows) {
    let result = [];

    // Generate each row
    for (let i = 0; i < numRows; i++) {
        let row = [];

        // Initialize fixed-gap pointers
        let P1 = 0;
        let P2 = 1;

        // Generate elements of the current row
        for (let j = 0; j <= i; j++) {

            // First and last elements are always 1
            if (j === 0 || j === i) {
                row.push(1);
            } else {

                // Retrieve the previous row
                let prevRow = result[i - 1];

                // Add two adjacent elements
                row.push(prevRow[P1] + prevRow[P2]);

                // Move both pointers forward
                P1++;
                P2++;
            }
        }

        // Store the generated row
        result.push(row);
    }

    // Return the complete Pascal's Triangle
    return result;
};
```

``` cpp []
class Solution {
public:
    vector<vector<int>> generate(int numRows) {
        vector<vector<int>> result;

        for (int i = 0; i < numRows; i++) {
            vector<int> row;

            int P1 = 0;
            int P2 = 1;

            for (int j = 0; j <= i; j++) {

                // First and last elements are always 1
                if (j == 0 || j == i) {
                    row.push_back(1);
                } else {

                    // Access the previous row without copying
                    const vector<int>& prevRow = result[i - 1];

                    // Add two adjacent elements
                    row.push_back(prevRow[P1] + prevRow[P2]);

                    // Move both pointers forward
                    P1++;
                    P2++;
                }
            }

            // Store the generated row
            result.push_back(row);
        }

        return result;
    }
};
```

# Key Takeaways

- Identify the relationship between the current and previous rows.
- Reuse previously calculated results instead of recomputing them.
- Handle boundary elements separately.
- Use fixed-gap pointers to process adjacent elements.
- Use jagged arrays when rows have different lengths.
- Analyze complexity based on the actual number of generated elements.

This approach generates Pascal's Triangle in optimal quadratic
time with constant auxiliary space, excluding the required output.