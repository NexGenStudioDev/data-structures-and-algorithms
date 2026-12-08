
# [386. Lexicographical Numbers](https://leetcode.com/problems/lexicographical-numbers/)

**Difficulty:** Medium\
**Topics:** Depth-First Search (DFS), Trie

---

## Problem Statement

Given a positive integer `n`, generate and return all integers in the range `[1, n]`, inclusive, arranged in **lexicographical order**.

Lexicographical order, also known as dictionary order, is the ordering in which elements are compared character by character from left to right, rather than by their numerical values.

The returned array must contain exactly `n` integers, with every integer from `1` to `n` appearing exactly once.

Your algorithm must satisfy the following requirements:

- **Time Complexity:** `O(n)`
- **Extra Space Complexity:** `O(1)`, excluding the returned array.

---

## Understanding Lexicographical Order

Lexicographical order is similar to the way words are arranged in a dictionary.

Instead of comparing numbers based on their numerical values, we compare their digits as if they were strings.

For example, consider the numbers from `1` to `13`.

### Numerical Order

```text
1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13
```

### Lexicographical Order

```text
1, 10, 11, 12, 13, 2, 3, 4, 5, 6, 7, 8, 9
```

In numerical ordering, `2` appears before `10` because `2` is numerically smaller.

However, in lexicographical ordering, `10` appears before `2` because its first digit, `1`, comes before `2`.

---

## Numerical Order vs Lexicographical Order

| Numerical Order | Lexicographical Order |
|---|---|
| Compares numerical values | Compares digits character by character |
| 2 comes before 10 | 10 comes before 2 |
| 9 comes before 100 | 100 comes before 9 |
| 20 comes before 100 | 100 comes before 20 |
| Arranged by magnitude | Arranged in dictionary order |

---

## Rules of Lexicographical Ordering

### Rule 1: Compare Digits From Left to Right

Consider two numbers:

```text
12 and 21
```

Compare their first digits:

```text
12 → First digit = 1
21 → First digit = 2
```

Since `1` comes before `2`, `12` appears before `21`.

### Rule 2: Compare the Next Digit When Previous Digits Are Equal

Consider:

```text
12 and 13
```

Both numbers start with `1`.

Therefore, compare their second digits:

```text
12 → Second digit = 2
13 → Second digit = 3
```

Since `2` comes before `3`, `12` appears before `13`.

### Rule 3: A Prefix Comes Before Its Longer Extensions

Consider:

```text
1, 10, 100, 101
```

Their lexicographical order is:

```text
1 → 10 → 100 → 101
```

When one number's string representation is a prefix of another, the shorter representation appears first.

---

## Visual Representation

Consider `n = 25`.

The numbers can be visualized according to their digit prefixes:

```text
                    ROOT
                      │
     ┌────────────────┼────────────────┐
     │                │                │
     1                2              3 ... 9
     │                │
     ├── 10           ├── 20
     ├── 11           ├── 21
     ├── 12           ├── 22
     ├── 13           ├── 23
     ├── 14           ├── 24
     ├── 15           └── 25
     ├── 16
     ├── 17
     ├── 18
     └── 19
```

The lexicographical ordering of these numbers is:

```text
1, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19,
2, 20, 21, 22, 23, 24, 25,
3, 4, 5, 6, 7, 8, 9
```

Only numbers within the range `[1, n]` should appear in the returned array.

---

## Example 1

**Input:**

```text
n = 13
```

**Output:**

```text
[1, 10, 11, 12, 13, 2, 3, 4, 5, 6, 7, 8, 9]
```

**Explanation:**

All integers from `1` to `13` must be arranged in lexicographical order.

```text
1
├── 10
├── 11
├── 12
└── 13

2
3
4
5
6
7
8
9
```

The numbers beginning with the digit `1` appear before the numbers beginning with `2`, `3`, and the remaining digits.

Therefore, the required output is:

```text
[1, 10, 11, 12, 13, 2, 3, 4, 5, 6, 7, 8, 9]
```

---

## Example 2

**Input:**

```text
n = 2
```

**Output:**

```text
[1, 2]
```

**Explanation:**

There are only two integers in the given range.

Their numerical and lexicographical orders are identical.

---

## Example 3

**Input:**

```text
n = 1
```

**Output:**

```text
[1]
```

**Explanation:**

The range contains only one integer, so the returned array contains only `1`.

---

## Example 4

**Input:**

```text
n = 10
```

**Output:**

```text
[1, 10, 2, 3, 4, 5, 6, 7, 8, 9]
```

**Explanation:**

Although `10` is numerically greater than all the single-digit numbers, it appears immediately after `1` in lexicographical order because it begins with the digit `1`.

---

## Example 5

**Input:**

```text
n = 25
```

**Output:**

```text
[
    1, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19,
    2, 20, 21, 22, 23, 24, 25,
    3, 4, 5, 6, 7, 8, 9
]
```

---

## Constraints

- `1 <= n <= 5 * 10^4`

---

## Expected Input and Output

| Property | Description |
|---|---|
| Input | A positive integer `n` |
| Output | A one-dimensional array of integers |
| Range | `[1, n]`, inclusive |
| Output array length | `n` |
| Ordering | Lexicographical order |
| Duplicate elements | Not allowed |
| Required time complexity | O(n) |
| Required extra space complexity | O(1) |

---

## Important Notes

- Return integers, not strings.
- Every integer from `1` to `n` must appear exactly once.
- Do not include `0` in the returned array.
- Do not include numbers greater than `n`.
- The returned numbers must follow lexicographical order, not numerical order.
- The length of the returned array must be exactly `n`.
- Numbers with more digits do not necessarily appear later in lexicographical order.
- A shorter number appears before its longer extensions when it is their prefix.
- The space occupied by the returned array is excluded from the extra space complexity.

---

## Algorithm Requirements

You must design an algorithm that satisfies:

- **Time Complexity:** `O(n)`
- **Extra Space Complexity:** `O(1)`

A conventional comparison-based sorting approach generally requires `O(n log n)` comparisons and therefore does not satisfy the required linear time complexity.

## Solution

[Walkthrough](./doc/Approch1.md) · [JavaScript implementation](./code/index.js)
