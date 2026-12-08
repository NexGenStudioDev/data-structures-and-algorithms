# 119. Pascal's Triangle II

**Easy** · Arrays, row construction · [LeetCode problem](https://leetcode.com/problems/pascals-triangle-ii/)

## Problem statement

Given an integer `rowIndex`, return the row of Pascal's triangle at that zero-based index as a flat list. The top row is row 0 and contains `[1]`.

Both edges of a row contain `1`. An interior entry is the sum of the previous row's entry directly up-left and the entry directly up-right in the displayed triangle.

## Row index and output length

| Index | Row | Number of entries |
|---:|---|---:|
| 0 | `[1]` | 1 |
| 1 | `[1, 1]` | 2 |
| 2 | `[1, 2, 1]` | 3 |
| 3 | `[1, 3, 3, 1]` | 4 |
| 4 | `[1, 4, 6, 4, 1]` | 5 |

For `rowIndex = 4`, the middle entry comes from adding the two `3`s in row 3. Return a list of `rowIndex + 1` integers.

## Examples

| Input | Expected output |
|---|---|
| `rowIndex = 0` | `[1]` |
| `rowIndex = 1` | `[1, 1]` |
| `rowIndex = 3` | `[1, 3, 3, 1]` |
| `rowIndex = 5` | `[1, 5, 10, 10, 5, 1]` |

## Constraints

- `0 <= rowIndex <= 33`

## Follow-up

Can you produce the requested row using space proportional to a single row?

The companion problem returns all rows up to a specified count. [Pascal’s Triangle](../Pascal%27s%20Triangle/Question.md)

## Further reading

[Detailed question](../../04-Multidimensional%20Arrays/2D%20Rotate/leetcode/Pascal%27s%20Triangle%20II/Question.md) · [Solution walkthrough](../../04-Multidimensional%20Arrays/2D%20Rotate/leetcode/Pascal%27s%20Triangle%20II/doc/Approch1.md)
