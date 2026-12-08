[Problem statement](../Question.md)

[JavaScript implementation](../code/index.js)

# Intuition

We are given an integer `rowIndex`, and our task is to return the `rowIndex-th` row of Pascal's Triangle.

The triangle follows **0-based indexing**, which means its first row is considered Row 0, not Row 1.

Before solving the problem, let's understand how Pascal's Triangle is constructed.

## Understanding Pascal's Triangle

Pascal's Triangle is a triangular arrangement of numbers in which:

- The first element of every row is always `1`.
- The last element of every row is always `1`.
- Every middle element is the sum of the two adjacent elements directly above it.
- The number of elements in each row increases by one.

### Visual Representation

![2130580f-f8ab-4762-85bc-ce39eec43dca.png](https://assets.leetcode.com/users/images/abc25dbe-704f-430a-8509-5e3a0c8b6b67_1796710247.7005088.png)


For example:

```text
Input: rowIndex = 4

Output: [1, 4, 6, 4, 1]
```

Although Pascal's Triangle contains multiple rows, we only need to return the requested row.

---

## Pascal's Triangle I vs Pascal's Triangle II

There is an important difference between these two problems.

| Property | Pascal's Triangle I | Pascal's Triangle II |
|---|---|---|
| LeetCode Problem | 118 | 119 |
| Input | numRows | rowIndex |
| Input meaning | Number of rows | Index of required row |
| Output | Entire triangle | Only the required row |
| Return type | 2D Array | 1D Array |

For example, if the input is `4`:

### Pascal's Triangle I

```text
Input: numRows = 4

Output:

[
    [1],
    [1, 1],
    [1, 2, 1],
    [1, 3, 3, 1]
]
```

### Pascal's Triangle II

```text
Input: rowIndex = 4

Output:

[1, 4, 6, 4, 1]
```

In Pascal's Triangle II, we generate five rows if `rowIndex = 4`, because indexing starts from zero.

---

## Identifying the Pattern

Let's observe the relationship between consecutive rows.

```text
Row 0: [1]

Row 1: [1, 1]

Row 2: [1, 2, 1]

Row 3: [1, 3, 3, 1]

Row 4: [1, 4, 6, 4, 1]
```

Suppose we have already generated Row 3:

```text
Previous Row = [1, 3, 3, 1]
```

Now we want to generate Row 4.

We already know that its first and last elements must be `1`.

```text
Current Row = [1, ?, ?, ?, 1]
```

The only remaining task is to calculate the middle elements.

### How Are Middle Elements Calculated?

![Screenshot_20261208_114555.png](https://assets.leetcode.com/users/images/1af69107-4fb7-4778-9c45-af300f7d647f_1796710638.6932003.png)


The calculations are:

```text
First middle element  = 1 + 3 = 4

Second middle element = 3 + 3 = 6

Third middle element  = 3 + 1 = 4
```

Therefore:

```text
Current Row = [1, 4, 6, 4, 1]
```

This gives us a very important observation:

**If we already have the previous row, we can easily generate the current row.**

We do not need to calculate every element independently using factorials or mathematical formulas.

Instead, we can reuse the previously calculated results.

---

## Key Observations

| Observation | Explanation |
|---|---|
| Zero-based indexing | The first row has index 0 |
| Row length | Row i contains i + 1 elements |
| First element | Always 1 |
| Last element | Always 1 |
| Middle elements | Sum of two adjacent elements from the previous row |
| Dependency | Every row depends on its previous row |
| Symmetry | Every row is symmetrical |
| Required output | Only result[rowIndex] |

For example:

```text
Row Index     Number of Elements

    0                 1
    1                 2
    2                 3
    3                 4
    4                 5
    5                 6
```

Therefore, the number of elements in row `i` is:

$$
\text{Number of elements} = i + 1
$$

---

## Mathematical Relationship

Let `T[i][j]` represent the element at row `i` and column `j`.

For boundary elements:

$$
T[i][0] = T[i][i] = 1
$$

For middle elements:

$$
T[i][j] = T[i-1][j-1] + T[i-1][j]
$$

Where:

- `i` represents the current row.
- `j` represents the current column.
- `i - 1` represents the previous row.
- `j - 1` represents the upper-left element.
- `j` represents the upper-right element.

### Index-Level Visualization

![Screenshot_20261208_114952.png](https://assets.leetcode.com/users/images/b0349b49-795d-4bf0-b28a-6712797eff49_1796710863.1952999.png)


For example, while generating Row 4 at column 2:

```text
T[4][2] = T[3][1] + T[3][2]

        = 3 + 3

        = 6
```

Instead of directly accessing `j - 1` and `j`, we can implement the same relationship using two pointers.

---

## Why Use Two Pointers?

We know that every middle element requires two consecutive elements from the previous row.

Consider:

```text
Previous Row = [1, 3, 3, 1]
```

We need to access consecutive pairs:

```text
Pair 1: (1, 3)

Pair 2: (3, 3)

Pair 3: (3, 1)
```

Rather than repeatedly calculating the positions, we initialize two pointers:

```javascript
let P1 = 0;
let P2 = 1;
```

Initially, both pointers are positioned at the beginning of the previous row.

### Initial Pointer Position

```text
Index:      0       1       2       3

Value:    [ 1       3       3       1 ]
            ^       ^
            P1      P2
```

After adding their corresponding values, we move both pointers forward.

```javascript
P1++;
P2++;
```

### Pointer Movement

```text
Step 1:

Index:      0       1       2       3
Value:    [ 1       3       3       1 ]
            ^       ^
            P1      P2

Sum = 1 + 3 = 4
```

```text
Step 2:

Index:      0       1       2       3
Value:    [ 1       3       3       1 ]
                    ^       ^
                    P1      P2

Sum = 3 + 3 = 6
```

```text
Step 3:

Index:      0       1       2       3
Value:    [ 1       3       3       1 ]
                            ^       ^
                            P1      P2

Sum = 3 + 1 = 4
```

Both pointers move in the same direction while maintaining a fixed gap of one position.

Therefore:

$$
P2 - P1 = 1
$$

This is an example of the **same-direction, fixed-gap two-pointer technique**.

However, the primary algorithmic pattern is Dynamic Programming because we construct each new row using previously computed results.

---

## Why Is This Dynamic Programming?

Dynamic Programming involves solving a problem by using the solutions of smaller subproblems.

In this problem:

```text
To generate Row 4, we need Row 3.

To generate Row 3, we need Row 2.

To generate Row 2, we need Row 1.

To generate Row 1, we start from Row 0.
```

### Dependency Diagram

```text
Row 0
  |
  v
Row 1
  |
  v
Row 2
  |
  v
Row 3
  |
  v
Row 4
  |
  v
Return Row 4
```

Instead of independently recalculating previous rows, we store them inside a result array and reuse them.

This is a bottom-up Dynamic Programming approach, also known as tabulation.

---

# Approach

We will generate Pascal's Triangle from Row 0 to the given `rowIndex`.

During every iteration, we will:

1. Create an empty array for the current row.
2. Initialize two pointers.
3. Insert `1` at the first and last positions.
4. Calculate the middle elements using the previous row.
5. Store the completed row inside the result array.
6. Return only the required row after generating all rows.

---

## Algorithm Flow

```text
               START
                 |
                 v
       Initialize result = []
                 |
                 v
             Set i = 0
                 |
                 v
       Is i <= rowIndex? -------- No --------+
                 |                           |
                Yes                          v
                 |                  Return result[rowIndex]
                 v                           |
       Initialize arr = []                   v
       P1 = 0, P2 = 1                       END
                 |
                 v
             Set j = 0
                 |
                 v
          Is j <= i? -------- No --------+
                 |                       |
                Yes                      v
                 |              result.push(arr)
                 v                       |
       Is j == 0 or j == i?              v
           /             \              i++
         Yes              No             |
          |                |             |
          v                v             |
    Insert 1       Get previous row     |
          |                |             |
          |                v             |
          |       Add prev[P1] + prev[P2]
          |                |
          |                v
          |            P1++, P2++
          |                |
          +-------+--------+
                  |
                  v
                 j++
                  |
                  +----> Check j <= i again

After storing each completed row,
check i <= rowIndex again.
```

---

## Step 1: Initialize the Result Array

```javascript
let result = [];
```

The `result` array will store every generated row of Pascal's Triangle.

Because every row is itself an array, `result` becomes a two-dimensional array.

For example:

```text
result = [
    [1],
    [1, 1],
    [1, 2, 1],
    [1, 3, 3, 1]
]
```

### Understanding the Array Structure

```text
Index          Stored Row

result[0]  ->  [1]

result[1]  ->  [1, 1]

result[2]  ->  [1, 2, 1]

result[3]  ->  [1, 3, 3, 1]
```

Notice that every inner array has a different length.

This type of structure is also called a jagged array.

We store previous rows because they contain the values required to construct the next row.

---

## Step 2: Generate All Required Rows

```javascript
for (let i = 0; i <= rowIndex; i++)
```

The outer loop controls which row is currently being generated.

### Why Do We Use `i <= rowIndex`?

The input represents a zero-based row index, not the total number of rows.

For example:

```text
rowIndex = 4
```

The loop executes as follows:

| Iteration | i | Row Generated |
|---|---|---|
| 1 | 0 | Row 0 |
| 2 | 1 | Row 1 |
| 3 | 2 | Row 2 |
| 4 | 3 | Row 3 |
| 5 | 4 | Row 4 |

If we used `i < rowIndex`, the loop would stop before generating the required row.

Therefore, we must use:

```javascript
i <= rowIndex
```

---

## Step 3: Initialize the Current Row

```javascript
let arr = [];
```

Every iteration of the outer loop represents a new row.

Therefore, we need a fresh array for every row.

For example:

```text
Iteration 1:

arr = []

After processing:

arr = [1]
```

```text
Iteration 2:

arr = []

After processing:

arr = [1, 1]
```

We create `arr` inside the outer loop so that values from previous rows do not accidentally remain in the current row.

Once the row is completed, it will be inserted into `result`.

---

## Step 4: Initialize Two Pointers

```javascript
let P1 = 0;
let P2 = 1;
```

Both pointers are used to access adjacent elements of the previous row.

```text
P1 = Index of the left element

P2 = Index of the right element
```

### Why Are the Pointers Initialized Inside the Outer Loop?

Every time we generate a new row, we need to traverse its previous row from the beginning.

For example:

```text
Generating Row 3:

Previous Row = [1, 2, 1]

P1 = 0
P2 = 1
```

After generating Row 3, the pointers have already moved forward.

When generating Row 4, we have a different previous row.

```text
Generating Row 4:

Previous Row = [1, 3, 3, 1]
```

We must reset both pointers:

```text
P1 = 0
P2 = 1
```

If we do not reset them, we may skip elements or access invalid indices.

---

## Step 5: Generate Elements of the Current Row

```javascript
for (let j = 0; j <= i; j++)
```

The inner loop controls the column position of the current row.

We know that row `i` contains exactly `i + 1` elements.

Therefore, `j` starts from `0` and continues until `i`.

For example, while generating Row 4:

```text
i = 4

j = 0, 1, 2, 3, 4
```

### Column Visualization

```text
Column Index:    0     1     2     3     4

Current Row:   [ 1     ?     ?     ?     1 ]
                 ^                       ^
               First                    Last
```

For every column, there are two possible cases.

---

### Case 1: First or Last Element

```javascript
if (j == 0 || j == i) {
    arr.push(1);
}
```

The condition checks whether the current position is a boundary position.

```text
j == 0  -> First element

j == i  -> Last element
```

The logical OR operator `||` means that the condition becomes true if either condition is true.

For Row 4:

| j | j == 0 | j == i | Result |
|---|---|---|---|
| 0 | True | False | Insert 1 |
| 1 | False | False | Calculate sum |
| 2 | False | False | Calculate sum |
| 3 | False | False | Calculate sum |
| 4 | False | True | Insert 1 |

Since the boundary elements of Pascal's Triangle are always `1`, we insert them directly.

We do not need to access the previous row or move the pointers for boundary elements.

---

### Case 2: Middle Element

If the current element is not a boundary element, the `else` block executes.

```javascript
else {
    let prevIndex = result[i - 1];

    arr.push(prevIndex[P1] + prevIndex[P2]);

    P1++;
    P2++;
}
```

Let's understand each line separately.

---

### Step 5.1: Retrieve the Previous Row

```javascript
let prevIndex = result[i - 1];
```

The variable `i` represents the current row index.

Therefore, `i - 1` represents the row immediately above it.

Suppose:

```text
i = 4
```

At this moment, our result array contains:

```text
result = [
    [1],
    [1, 1],
    [1, 2, 1],
    [1, 3, 3, 1]
]
```

Its indices are:

```text
Index 0  ->  [1]

Index 1  ->  [1, 1]

Index 2  ->  [1, 2, 1]

Index 3  ->  [1, 3, 3, 1]
```

Now:

```javascript
let prevIndex = result[i - 1];
```

Becomes:

```javascript
let prevIndex = result[4 - 1];
```

Which becomes:

```javascript
let prevIndex = result[3];
```

Therefore:

```text
prevIndex = [1, 3, 3, 1]
```

Although the variable is named `prevIndex`, it actually stores a reference to the previous row array, not an integer index.

### Why Not Use `result[i]`?

We are currently constructing Row `i`.

That row has not yet been inserted into `result`.

For example:

```text
Currently generating Row 4:

result[0] -> Available
result[1] -> Available
result[2] -> Available
result[3] -> Available
result[4] -> Not available yet
```

Therefore, accessing `result[i]` would return `undefined`.

We must access:

```javascript
result[i - 1]
```

because the previous row has already been completely generated.

### Does This Copy the Entire Previous Row?

No.

In JavaScript, assigning an existing array to another variable creates another reference to the same array.

```text
result[3] ------+
                |
                v
           [1, 3, 3, 1]
                ^
                |
prevIndex ------+
```

Therefore:

```javascript
let prevIndex = result[i - 1];
```

takes constant time and constant additional space.

We are only reading values from the previous row, so its contents remain unchanged.

---

### Step 5.2: Calculate the Middle Element

```javascript
arr.push(prevIndex[P1] + prevIndex[P2]);
```

Suppose:

```text
prevIndex = [1, 3, 3, 1]

P1 = 0
P2 = 1
```

Then:

```text
prevIndex[P1] = prevIndex[0] = 1

prevIndex[P2] = prevIndex[1] = 3
```

Their sum is:

```text
1 + 3 = 4
```

Therefore:

```javascript
arr.push(4);
```

The current row becomes:

```text
arr = [1, 4]
```

This operation follows the fundamental rule of Pascal's Triangle.

---

### Step 5.3: Move Both Pointers Forward

```javascript
P1++;
P2++;
```

Once we calculate the current middle element, we need to access the next pair of adjacent elements.

Before moving:

```text
P1 = 0
P2 = 1
```

After moving:

```text
P1 = 1
P2 = 2
```

### Visualization

```text
Before:

Index:     0      1      2      3

Value:   [ 1      3      3      1 ]
           ^      ^
           P1     P2
```

```text
After:

Index:     0      1      2      3

Value:   [ 1      3      3      1 ]
                  ^      ^
                  P1     P2
```

The next sum becomes:

```text
3 + 3 = 6
```

This process continues until all middle elements are calculated.

### Why Do Both Pointers Move Together?

We need consecutive pairs, including overlapping pairs.

```text
Required pairs:

(0, 1)
(1, 2)
(2, 3)
(3, 4)
```

Moving only one pointer would break the adjacency relationship.

Moving both pointers preserves:

$$
P2 = P1 + 1
$$

### Why Don't We Increment the Pointers for Boundary Elements?

Boundary elements are directly inserted as `1`.

They do not use any values from the previous row.

If we move the pointers while inserting the first boundary element, we would skip the first required pair.

For example:

```text
Previous Row = [1, 3, 3, 1]
```

Correct first pair:

```text
P1 = 0
P2 = 1

1 + 3 = 4
```

If we incorrectly increment the pointers during the first boundary element:

```text
P1 = 1
P2 = 2

3 + 3 = 6
```

The first middle element would incorrectly become `6` instead of `4`.

Therefore, pointer movement must happen only inside the `else` block.

---

## Step 6: Store the Completed Row

```javascript
result.push(arr);
```

Once the inner loop finishes, the entire current row has been generated.

For example:

```text
Before:

result = [
    [1],
    [1, 1],
    [1, 2, 1]
]

arr = [1, 3, 3, 1]
```

After executing:

```javascript
result.push(arr);
```

We get:

```text
result = [
    [1],
    [1, 1],
    [1, 2, 1],
    [1, 3, 3, 1]
]
```

The newly generated row is now available for constructing the next row.

### Why Do We Push `arr` Outside the Inner Loop?

The inner loop constructs individual elements.

The outer loop constructs complete rows.

If we push `arr` inside the inner loop, we would insert multiple references to an incomplete or evolving row.

Therefore, we must wait until the entire row is completed before inserting it into `result`.

---

## Step 7: Return the Required Row

```javascript
return result[rowIndex];
```

After completing the outer loop, all rows from `0` to `rowIndex` have been generated.

For example:

```text
rowIndex = 4

result = [
    [1],
    [1, 1],
    [1, 2, 1],
    [1, 3, 3, 1],
    [1, 4, 6, 4, 1]
]
```

We only need the row at index 4.

```javascript
return result[4];
```

Final output:

```text
[1, 4, 6, 4, 1]
```

Unlike Pascal's Triangle I, we do not return the complete two-dimensional array.

---

# Detailed Dry Run

## Example

```text
Input: rowIndex = 4

Expected Output:

[1, 4, 6, 4, 1]
```

### Initial State

```text
rowIndex = 4

result = []
```

---

## Outer Loop Iteration 1: i = 0

We are generating Row 0.

### Initialization

```text
arr = []

P1 = 0

P2 = 1
```

The inner loop runs from `j = 0` to `j = 0`.

| j | P1 | P2 | Condition | Operation | arr |
|---|---|---|---|---|---|
| 0 | 0 | 1 | Boundary | Insert 1 | [1] |

Since `j == 0` is true, we directly insert `1`.

No previous row is accessed.

No pointer movement occurs.

### Completed Row

```text
arr = [1]
```

Insert it into `result`.

```text
result = [
    [1]
]
```

### Triangle State

```text
1
```

---

## Outer Loop Iteration 2: i = 1

We are generating Row 1.

### Initialization

```text
arr = []

P1 = 0

P2 = 1
```

The inner loop runs from `j = 0` to `j = 1`.

| j | P1 | P2 | Condition | Operation | arr |
|---|---|---|---|---|---|
| 0 | 0 | 1 | First element | Insert 1 | [1] |
| 1 | 0 | 1 | Last element | Insert 1 | [1, 1] |

Both elements are boundary elements.

There are no middle elements.

Therefore, the `else` block does not execute.

### Completed Row

```text
arr = [1, 1]
```

### Updated Result

```text
result = [
    [1],
    [1, 1]
]
```

### Triangle State

```text
       1

    1     1
```

---

## Outer Loop Iteration 3: i = 2

We are generating Row 2.

### Initialization

```text
arr = []

P1 = 0

P2 = 1
```

The previous row is:

```text
result[i - 1]

result[2 - 1]

result[1]

[1, 1]
```

### Inner Loop: j = 0

The first element is always `1`.

```text
arr = [1]

P1 = 0
P2 = 1
```

### Inner Loop: j = 1

This is a middle element.

```text
Previous Row:

Index:      0      1

Value:    [ 1      1 ]
            ^      ^
            P1     P2
```

Calculation:

```text
prevIndex[P1] + prevIndex[P2]

= prevIndex[0] + prevIndex[1]

= 1 + 1

= 2
```

Insert `2`:

```text
arr = [1, 2]
```

Move pointers:

```text
P1 = 1
P2 = 2
```

### Inner Loop: j = 2

Since `j == i`, this is the last element.

Insert `1`.

```text
arr = [1, 2, 1]
```

### Complete Iteration Table

| j | P1 Before | P2 Before | Operation | arr After |
|---|---|---|---|---|
| 0 | 0 | 1 | Insert 1 | [1] |
| 1 | 0 | 1 | 1 + 1 = 2 | [1, 2] |
| 2 | 1 | 2 | Insert 1 | [1, 2, 1] |

### Updated Result

```text
result = [
    [1],
    [1, 1],
    [1, 2, 1]
]
```

### Triangle State

```text
          1

       1     1

    1     2     1
```

---

## Outer Loop Iteration 4: i = 3

We are generating Row 3.

### Initialization

```text
arr = []

P1 = 0

P2 = 1
```

Previous row:

```text
prevIndex = result[3 - 1]

prevIndex = result[2]

prevIndex = [1, 2, 1]
```

### Inner Loop: j = 0

Insert the first boundary element.

```text
arr = [1]
```

### Inner Loop: j = 1

```text
Index:      0      1      2

Value:    [ 1      2      1 ]
            ^      ^
            P1     P2
```

Calculation:

```text
1 + 2 = 3
```

Current row:

```text
arr = [1, 3]
```

Move pointers:

```text
P1 = 1
P2 = 2
```

### Inner Loop: j = 2

```text
Index:      0      1      2

Value:    [ 1      2      1 ]
                   ^      ^
                   P1     P2
```

Calculation:

```text
2 + 1 = 3
```

Current row:

```text
arr = [1, 3, 3]
```

Move pointers:

```text
P1 = 2
P2 = 3
```

### Inner Loop: j = 3

This is the last element.

Insert `1`.

```text
arr = [1, 3, 3, 1]
```

### Complete Iteration Table

| j | P1 Before | P2 Before | Operation | arr After |
|---|---|---|---|---|
| 0 | 0 | 1 | Insert 1 | [1] |
| 1 | 0 | 1 | 1 + 2 = 3 | [1, 3] |
| 2 | 1 | 2 | 2 + 1 = 3 | [1, 3, 3] |
| 3 | 2 | 3 | Insert 1 | [1, 3, 3, 1] |

### Updated Result

```text
result = [
    [1],
    [1, 1],
    [1, 2, 1],
    [1, 3, 3, 1]
]
```

### Triangle State

```text
             1

          1     1

       1     2     1

    1     3     3     1
```

---

## Outer Loop Iteration 5: i = 4

We are now generating our required row.

### Initialization

```text
arr = []

P1 = 0

P2 = 1
```

Previous row:

```text
prevIndex = result[4 - 1]

prevIndex = result[3]

prevIndex = [1, 3, 3, 1]
```

Expected current row:

```text
[1, ?, ?, ?, 1]
```

### Inner Loop: j = 0

Check the boundary condition:

```text
j == 0 || j == i

0 == 0 || 0 == 4

true || false

true
```

Insert `1`.

```text
arr = [1]

P1 = 0
P2 = 1
```

Pointers remain unchanged.

---

### Inner Loop: j = 1

The boundary condition is false.

Therefore, the `else` block executes.

```text
Previous Row:

Index:      0       1       2       3

Value:    [ 1       3       3       1 ]
            ^       ^
            P1      P2
```

Calculation:

```text
prevIndex[P1] + prevIndex[P2]

= prevIndex[0] + prevIndex[1]

= 1 + 3

= 4
```

Insert `4`.

```text
Current Row:

[1, 4]
```

Move pointers:

```text
P1 = 1

P2 = 2
```

---

### Inner Loop: j = 2

The boundary condition is false again.

```text
Previous Row:

Index:      0       1       2       3

Value:    [ 1       3       3       1 ]
                    ^       ^
                    P1      P2
```

Calculation:

```text
prevIndex[P1] + prevIndex[P2]

= prevIndex[1] + prevIndex[2]

= 3 + 3

= 6
```

Insert `6`.

```text
Current Row:

[1, 4, 6]
```

Move pointers:

```text
P1 = 2

P2 = 3
```

---

### Inner Loop: j = 3

This is the third middle element.

```text
Previous Row:

Index:      0       1       2       3

Value:    [ 1       3       3       1 ]
                            ^       ^
                            P1      P2
```

Calculation:

```text
prevIndex[P1] + prevIndex[P2]

= prevIndex[2] + prevIndex[3]

= 3 + 1

= 4
```

Insert `4`.

```text
Current Row:

[1, 4, 6, 4]
```

Move pointers:

```text
P1 = 3

P2 = 4
```

Notice that `P2 = 4` is outside the previous row.

However, this does not cause an error because the next iteration is a boundary element, and we do not access the previous row again.

---

### Inner Loop: j = 4

Check the boundary condition:

```text
j == 0 || j == i

4 == 0 || 4 == 4

false || true

true
```

Insert the last `1`.

```text
arr = [1, 4, 6, 4, 1]
```

No previous-row access occurs.

The row is now complete.

---

### Complete Pointer Movement Table

| j | P1 Before | P2 Before | Operation | P1 After | P2 After | Current Row |
|---|---|---|---|---|---|---|
| 0 | 0 | 1 | Insert 1 | 0 | 1 | [1] |
| 1 | 0 | 1 | 1 + 3 = 4 | 1 | 2 | [1, 4] |
| 2 | 1 | 2 | 3 + 3 = 6 | 2 | 3 | [1, 4, 6] |
| 3 | 2 | 3 | 3 + 1 = 4 | 3 | 4 | [1, 4, 6, 4] |
| 4 | 3 | 4 | Insert 1 | 3 | 4 | [1, 4, 6, 4, 1] |

---

## Complete Execution Summary

| Outer Loop (i) | Previous Row | Generated Row | Total Stored Elements |
|---|---|---|---|
| 0 | Not required | [1] | 1 |
| 1 | Not required | [1, 1] | 3 |
| 2 | [1, 1] | [1, 2, 1] | 6 |
| 3 | [1, 2, 1] | [1, 3, 3, 1] | 10 |
| 4 | [1, 3, 3, 1] | [1, 4, 6, 4, 1] | 15 |

---

## Final Result Array

```text
result = [
    [1],
    [1, 1],
    [1, 2, 1],
    [1, 3, 3, 1],
    [1, 4, 6, 4, 1]
]
```

### Final Pascal's Triangle

```text
                1

             1     1

          1     2     1

       1     3     3     1

    1     4     6     4     1
    -------------------------
             Required Row
```

Finally:

```javascript
return result[rowIndex];
```

Becomes:

```javascript
return result[4];
```

### Final Output

```text
[1, 4, 6, 4, 1]
```

---

# Why Does This Approach Work?

We can prove the correctness of this approach using mathematical induction.

## Base Case

When `i = 0`, the inner loop runs only once.

Since `j = 0`, the boundary condition is true.

Therefore, the generated row is:

```text
[1]
```

This is the correct first row of Pascal's Triangle.

---

## Inductive Hypothesis

Assume that every row before the current row `i` has been generated correctly.

In particular, assume that:

```text
result[i - 1]
```

contains the correct previous row.

---

## Inductive Step

We now generate row `i`.

There are two possible cases.

### Boundary Elements

When:

```text
j = 0 or j = i
```

The algorithm inserts `1`.

This is correct because the first and last elements of every row in Pascal's Triangle are always `1`.

### Middle Elements

For every middle position:

```text
1 <= j < i
```

The pointers satisfy:

```text
P1 = j - 1

P2 = j
```

Initially, the first middle position is `j = 1`, and:

```text
P1 = 0

P2 = 1
```

After processing each middle element, both pointers move forward by one.

Therefore, the pointer relationship remains valid throughout the inner loop.

The algorithm calculates:

$$
T[i][j] = T[i-1][P1] + T[i-1][P2]
$$

Substituting the pointer positions:

$$
T[i][j] = T[i-1][j-1] + T[i-1][j]
$$

This is exactly the recurrence relation of Pascal's Triangle.

Since the previous row is correct by our inductive hypothesis, every calculated element of the current row is also correct.

Therefore, row `i` is generated correctly.

---

## Conclusion of the Proof

The base case is correct.

Every subsequent row is correctly generated using its previous row.

By mathematical induction, all rows from `0` to `rowIndex` are generated correctly.

Therefore:

```javascript
return result[rowIndex];
```

always returns the correct row of Pascal's Triangle.

---

# Edge Cases

## Edge Case 1: Minimum Input

```text
Input: rowIndex = 0

Output: [1]
```

The first and last positions are the same.

Because we use a single `if` condition with the logical OR operator, only one `1` is inserted.

---

## Edge Case 2: No Middle Elements

```text
Input: rowIndex = 1

Output: [1, 1]
```

Both elements are boundary elements.

The previous row is never accessed.

---

## Edge Case 3: Exactly One Middle Element

```text
Input: rowIndex = 2

Output: [1, 2, 1]
```

The algorithm performs exactly one addition.

```text
1 + 1 = 2
```

---

## Edge Case 4: Odd Number of Elements

```text
Input: rowIndex = 4

Output: [1, 4, 6, 4, 1]
```

There is a single central element.

The algorithm handles it automatically using adjacent values from the previous row.

---

## Edge Case 5: Even Number of Elements

```text
Input: rowIndex = 5

Output: [1, 5, 10, 10, 5, 1]
```

There are two central elements.

The same recurrence relation works without any additional conditions.

---

## Edge Case 6: Large Row Index

The algorithm continues generating rows until the requested row is reached.

It works correctly within the problem's constraints.

However, storing the entire triangle consumes quadratic space, which can be optimized.

---

## Edge Case 7: Pointer Outside the Previous Row

Consider the final pointer state while generating Row 4.

```text
Previous Row = [1, 3, 3, 1]

Valid indices = 0, 1, 2, 3

P1 = 3

P2 = 4
```

Although `P2` is outside the previous row, the algorithm does not access it because the final element is handled directly by the boundary condition.

Therefore, no invalid array access occurs.

---

# Common Mistakes

## Mistake 1: Incorrect Outer Loop Condition

Incorrect:

```javascript
for (let i = 0; i < rowIndex; i++)
```

This does not generate the required row.

Correct:

```javascript
for (let i = 0; i <= rowIndex; i++)
```

---

## Mistake 2: Incorrect Inner Loop Condition

Incorrect:

```javascript
for (let j = 0; j < i; j++)
```

This generates only `i` elements instead of `i + 1`.

Correct:

```javascript
for (let j = 0; j <= i; j++)
```

---

## Mistake 3: Accessing the Current Row Instead of the Previous Row

Incorrect:

```javascript
let prevIndex = result[i];
```

The current row has not yet been stored.

Correct:

```javascript
let prevIndex = result[i - 1];
```

---

## Mistake 4: Initializing Both Pointers at the Same Index

Incorrect:

```javascript
let P1 = 0;
let P2 = 0;
```

This adds the same element twice instead of adding two adjacent elements.

Correct:

```javascript
let P1 = 0;
let P2 = 1;
```

---

## Mistake 5: Moving Pointers for Boundary Elements

Incorrect:

```javascript
if (j == 0 || j == i) {
    arr.push(1);
    P1++;
    P2++;
}
```

This skips the first required pair.

Correct:

```javascript
if (j == 0 || j == i) {
    arr.push(1);
}
```

Pointers should only move after calculating a middle element.

---

## Mistake 6: Not Resetting the Pointers

If the pointers are initialized outside the outer loop, their values continue increasing across different rows.

Always initialize them inside the outer loop.

```javascript
for (let i = 0; i <= rowIndex; i++) {
    let P1 = 0;
    let P2 = 1;
}
```

---

## Mistake 7: Returning the Entire Triangle

Incorrect:

```javascript
return result;
```

This returns a two-dimensional array.

Correct:

```javascript
return result[rowIndex];
```

The problem requires only a one-dimensional array representing the requested row.

---

# Complexity

Let `n` represent the given `rowIndex`.

## Time Complexity: O(n²)

The outer loop executes `n + 1` times.

The number of inner-loop iterations depends on the current row index.

| Row Index | Number of Inner Loop Iterations |
|---|---|
| 0 | 1 |
| 1 | 2 |
| 2 | 3 |
| 3 | 4 |
| ... | ... |
| n | n + 1 |

Therefore, the total number of iterations is:

$$
T(n) = 1 + 2 + 3 + 4 + \cdots + (n+1)
$$

Using the arithmetic series formula:

$$
T(n) = \frac{(n+1)(n+2)}{2}
$$

Expanding:

$$
T(n) = \frac{n^2 + 3n + 2}{2}
$$

Ignoring constants and lower-order terms:

$$
\boxed{O(n^2)}
$$

Each inner-loop iteration performs constant-time operations such as:

- Checking the boundary condition.
- Accessing array elements.
- Adding two numbers.
- Incrementing pointers.
- Inserting an element using amortized O(1) push.

Therefore, the overall time complexity is:

$$
O(n^2)
$$

### Example of Operation Growth

| rowIndex | Generated Rows | Total Generated Elements |
|---|---|---|
| 0 | 1 | 1 |
| 1 | 2 | 3 |
| 2 | 3 | 6 |
| 4 | 5 | 15 |
| 10 | 11 | 66 |
| 20 | 21 | 231 |
| 33 | 34 | 595 |

The total number of generated elements grows quadratically.

---

## Space Complexity: O(n²)

We store all rows of Pascal's Triangle inside the `result` array.

```text
Row 0     -> 1 element
Row 1     -> 2 elements
Row 2     -> 3 elements
Row 3     -> 4 elements
...
Row n     -> n + 1 elements
```

Therefore, the total number of stored elements is:

$$
S(n) = 1 + 2 + 3 + \cdots + (n+1)
$$

Using the arithmetic series formula:

$$
S(n) = \frac{(n+1)(n+2)}{2}
$$

Hence:

$$
\boxed{O(n^2)}
$$

### Individual Space Requirements

| Variable | Space Complexity |
|---|---|
| result | O(n²) |
| arr | O(n) |
| P1 | O(1) |
| P2 | O(1) |
| i | O(1) |
| j | O(1) |
| prevIndex reference | O(1) |
| Returned row | O(n) |

The current row eventually becomes part of `result`, so it is already included in the total storage.

Even if we exclude the returned row, storing all the previous rows still requires quadratic auxiliary space.

Therefore, both total space and auxiliary space are:

$$
O(n^2)
$$

---

# Code

```javascript []
/**
 * @param {number} rowIndex
 * @return {number[]}
 */
var getRow = function (rowIndex) {

    // Stores all generated rows of Pascal's Triangle
    let result = [];

    // Generate rows from index 0 to rowIndex
    for (let i = 0; i <= rowIndex; i++) {

        // Stores the elements of the current row
        let arr = [];

        // Two pointers for adjacent elements
        // of the previous row
        let P1 = 0;
        let P2 = 1;

        // Every row i contains i + 1 elements
        for (let j = 0; j <= i; j++) {

            // First and last elements are always 1
            if (j == 0 || j == i) {

                arr.push(1);

            } else {

                // Retrieve the previously generated row
                let prevIndex = result[i - 1];

                // Calculate the current middle element
                arr.push(prevIndex[P1] + prevIndex[P2]);

                // Move both pointers forward
                P1++;
                P2++;
            }
        }

        // Store the completed row
        result.push(arr);
    }

    // Return only the requested row
    return result[rowIndex];
};
```

**Time Complexity: O(n²)**

**Space Complexity: O(n²)**

---

If you found this explanation helpful, consider upvoting the solution.

Happy Coding!
