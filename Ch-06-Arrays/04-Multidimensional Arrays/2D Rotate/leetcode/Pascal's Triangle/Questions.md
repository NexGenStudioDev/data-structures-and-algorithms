
# [118. Pascal's Triangle](https://leetcode.com/problems/pascals-triangle/)

**Difficulty:** Easy\
**Topics:** Array, Dynamic Programming, Two Pointers

---

## Problem Statement

Given an integer `numRows`, generate and return the first `numRows` rows of **Pascal's Triangle** as a two-dimensional array.

Pascal's Triangle is a triangular arrangement of numbers where each row is constructed using the values of the previous row.

The triangle follows these rules:

- The first row contains only one element, `1`.
- The first and last elements of every row are always `1`.
- Every middle element is the sum of the two adjacent elements directly above it in the previous row.
- Each new row contains one more element than the previous row.
- The triangle follows zero-based indexing, meaning the first row is considered Row 0.

## Visual Representation

![Pascal's Triangle](https://upload.wikimedia.org/wikipedia/commons/0/0d/PascalTriangleAnimated2.gif)



![2130580f-f8ab-4762-85bc-ce39eec43dca.png](https://assets.leetcode.com/users/images/abc25dbe-704f-430a-8509-5e3a0c8b6b67_1796710247.7005088.png)



For a given integer `numRows`, return all the rows starting from index `0` to `numRows - 1`.

The returned two-dimensional array must contain exactly `numRows` rows, where the row at index `i` contains exactly `i + 1` elements.

---

## Example 1

**Input:**

```text
numRows = 5
```

**Output:**

```text
[
    [1],
    [1, 1],
    [1, 2, 1],
    [1, 3, 3, 1],
    [1, 4, 6, 4, 1]
]
```

**Explanation:**

Since `numRows = 5`, we need to return the first five rows of Pascal's Triangle.

```text
             1
          1     1
       1     2     1
    1     3     3     1
 1     4     6     4     1
```

Each middle element is obtained by adding the two adjacent elements from the previous row.

For example, the middle elements of the fifth row are:

```text
1 + 3 = 4
3 + 3 = 6
3 + 1 = 4
```

The first and last elements remain `1`.

Therefore, the fifth row becomes:

```text
[1, 4, 6, 4, 1]
```

---

## Example 2

**Input:**

```text
numRows = 1
```

**Output:**

```text
[[1]]
```

**Explanation:**

Only the first row is required.

The first row of Pascal's Triangle contains a single element, `1`.

---

## Example 3

**Input:**

```text
numRows = 3
```

**Output:**

```text
[
    [1],
    [1, 1],
    [1, 2, 1]
]
```

**Explanation:**

The first three rows of Pascal's Triangle are returned.

The middle element of the third row is calculated as:

```text
1 + 1 = 2
```

Therefore, the third row is `[1, 2, 1]`.

---

## Example 4

**Input:**

```text
numRows = 6
```

**Output:**

```text
[
    [1],
    [1, 1],
    [1, 2, 1],
    [1, 3, 3, 1],
    [1, 4, 6, 4, 1],
    [1, 5, 10, 10, 5, 1]
]
```

---

## Constraints

- `1 <= numRows <= 30`

---

## Expected Input and Output

| Property | Description |
|---|---|
| Input | An integer `numRows` |
| Output | A two-dimensional array of integers |
| Number of rows | `numRows` |
| Elements in row `i` | `i + 1` |
| First element | Always `1` |
| Last element | Always `1` |

---

## Important Notes

- Return the entire Pascal's Triangle up to the given number of rows.
- Do not return only the last row.
- Each row must be represented as a separate array.
- The length of each row must increase by one.
- The order of the generated rows must be preserved.

## Solution

[Walkthrough](./doc/Approch1.md) · [JavaScript implementation](./code/index.js)
