# 118. Pascal's Triangle

**Easy** · Arrays, 2D array construction · [LeetCode problem](https://leetcode.com/problems/pascals-triangle/)

## Problem statement

Given the integer `numRows`, return the first `numRows` rows of Pascal's triangle as a nested list. The top row is `[1]`. Each successive row contains one more entry than the previous row.

The first and last entries of each row are `1`. For an interior entry, add the values in the previous row at the same column and one column to its left.

## Read the triangle

```text
Row 0           1
Row 1         1   1
Row 2       1   2   1
Row 3     1   3   3   1
```

For example, the two interior entries of row 3 come from `1 + 2` and `2 + 1` in row 2. The requested row count includes row 0. If `numRows = 4`, the output ends at row 3.

## Examples

| Input | Expected output |
|---|---|
| `numRows = 1` | `[[1]]` |
| `numRows = 2` | `[[1], [1, 1]]` |
| `numRows = 5` | `[[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1]]` |

## Constraints

- `1 <= numRows <= 30`

## Output checklist

- Return exactly `numRows` inner lists.
- With zero-based row numbering, row `r` contains `r + 1` entries.
- Keep rows in order from the top of the triangle.

The companion problem asks for a single row by index. [Pascal’s Triangle II](../Pascal%27s%20Triangle%20II/Question.md)

## Further reading

[Detailed question](../../04-Multidimensional%20Arrays/2D%20Rotate/leetcode/Pascal%27s%20Triangle/Questions.md) · [Solution walkthrough](../../04-Multidimensional%20Arrays/2D%20Rotate/leetcode/Pascal%27s%20Triangle/doc/Approch1.md)
