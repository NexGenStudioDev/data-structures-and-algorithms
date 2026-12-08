
# [119. Pascal's Triangle II](https://leetcode.com/problems/pascals-triangle-ii/)

**Difficulty:** Easy\
**Topics:** Array, Dynamic Programming

---

## Problem Statement

Given an integer `rowIndex`, return the row at the given `rowIndex` (0-indexed) of **Pascal's Triangle** as a one-dimensional array.

Pascal's Triangle is a triangular arrangement of numbers in which every middle element is calculated by adding the two adjacent elements directly above it from the previous row.

Pascal's Triangle follows these rules:

- The first row contains a single element, `1`.
- The first and last elements of every row are always `1`.
- Every middle element is the sum of the two adjacent elements from the previous row.
- Each row contains one more element than its previous row.
- Row indexing starts from `0`.
- The row at index `i` contains exactly `i + 1` elements.

## Visual Representation

![Pascal's Triangle](https://upload.wikimedia.org/wikipedia/commons/0/0d/PascalTriangleAnimated2.gif)


![2130580f-f8ab-4762-85bc-ce39eec43dca.png](https://assets.leetcode.com/users/images/abc25dbe-704f-430a-8509-5e3a0c8b6b67_1796710247.7005088.png)

Unlike **Pascal's Triangle I**, where we return the entire triangle, this problem requires returning only the row corresponding to the given `rowIndex`.

---

## Example 1

**Input:**

```text
rowIndex = 3
```

**Output:**

```text
[1, 3, 3, 1]
```

**Explanation:**

Consider the first four rows of Pascal's Triangle:

```text
          1              Row 0

       1     1           Row 1

    1     2     1        Row 2

 1     3     3     1     Row 3
```

Since `rowIndex = 3`, we return only Row 3.

Therefore, the output is `[1, 3, 3, 1]`.

---

## Example 2

**Input:**

```text
rowIndex = 0
```

**Output:**

```text
[1]
```

**Explanation:**

The triangle follows zero-based indexing.

Row 0 is the first row of Pascal's Triangle and contains only one element, `1`.

---

## Example 3

**Input:**

```text
rowIndex = 1
```

**Output:**

```text
[1, 1]
```

**Explanation:**

Row 1 contains two elements. Both are boundary elements, so their values are `1`.

---

## Example 4

**Input:**

```text
rowIndex = 4
```

**Output:**

```text
[1, 4, 6, 4, 1]
```

**Explanation:**

The previous row is:

```text
[1, 3, 3, 1]
```

The relationship between the previous row and the required row is shown below:

```text
Previous Row (Row 3):

       1       3       3       1
        \     / \     / \     /
         \   /   \   /   \   /
          \ /     \ /     \ /

   1       4       6       4       1

Current Row (Row 4)
```

The middle elements are:

```text
1 + 3 = 4
3 + 3 = 6
3 + 1 = 4
```

The first and last elements remain `1`.

Therefore, the required row is:

```text
[1, 4, 6, 4, 1]
```

---

## Example 5

**Input:**

```text
rowIndex = 5
```

**Output:**

```text
[1, 5, 10, 10, 5, 1]
```

---

## Constraints

- `0 <= rowIndex <= 33`

---

## Expected Input and Output

| Property | Description |
|---|---|
| Input | An integer `rowIndex` |
| Output | A one-dimensional array of integers |
| Indexing | Zero-based indexing |
| Output array length | `rowIndex + 1` |
| First element | Always `1` |
| Last element | Always `1` |
| Middle elements | Sum of two adjacent elements from the previous row |

---

## Important Notes

- Return only the row at the specified `rowIndex`.
- Do not return the entire Pascal's Triangle.
- The returned array must contain exactly `rowIndex + 1` elements.
- The first and last elements must always be `1`.
- The order of elements in the required row must be preserved.

---

## Follow-Up

Could you optimize your algorithm to use only `O(rowIndex)` extra space?

## Solution

[Walkthrough](./doc/Approch1.md) · [JavaScript implementation](./code/index.js)
