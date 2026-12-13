# 1844. Replace All Digits with Characters

**Difficulty:** Easy  
**Topics:** String, Two Pointers

---

## Problem Statement

You are given a 0-indexed string `s` that contains lowercase English letters at even indices and digits at odd indices.

You must implement an operation `shift(c, x)`, where:

- `c` is a lowercase English character.
- `x` is a digit representing the number of positions to move forward in the alphabet.

For example:

```text
shift('a', 5) = 'f'
shift('x', 0) = 'x'
```

For every odd index `i`, replace the digit `s[i]` with the result of:

```text
shift(s[i - 1], s[i])
```

Return the string after replacing all digits.

It is guaranteed that the shifted character will never exceed `'z'`.

**Note:** The `shift(c, x)` function is not a predefined function. You must implement it as part of your solution.

---

## Example 1

**Input:**

```text
s = "a1c1e1"
```

**Output:**

```text
"abcdef"
```

**Explanation:**

```text
Index:    0     1     2     3     4     5
        +-----+-----+-----+-----+-----+-----+
Input:  |  a  |  1  |  c  |  1  |  e  |  1  |
        +-----+-----+-----+-----+-----+-----+
                 ↓           ↓           ↓
                a+1         c+1         e+1
                 ↓           ↓           ↓
        +-----+-----+-----+-----+-----+-----+
Output: |  a  |  b  |  c  |  d  |  e  |  f  |
        +-----+-----+-----+-----+-----+-----+
```

The digits are replaced as follows:

- `s[1]` → `shift('a', 1)` = `'b'`
- `s[3]` → `shift('c', 1)` = `'d'`
- `s[5]` → `shift('e', 1)` = `'f'`

**Final Answer:** `"abcdef"`

---

## Example 2

**Input:**

```text
s = "a1b2c3d4e"
```

**Output:**

```text
"abbdcfdhe"
```

**Explanation:**

```text
Index:    0   1   2   3   4   5   6   7   8

Input:    a   1   b   2   c   3   d   4   e
              ↓       ↓       ↓       ↓
             a+1     b+2     c+3     d+4
              ↓       ↓       ↓       ↓
Output:   a   b   b   d   c   f   d   h   e
```

The digits are replaced as follows:

- `s[1]` → `shift('a', 1)` = `'b'`
- `s[3]` → `shift('b', 2)` = `'d'`
- `s[5]` → `shift('c', 3)` = `'f'`
- `s[7]` → `shift('d', 4)` = `'h'`

The last character `'e'` remains unchanged because it is not a digit.

**Final Answer:** `"abbdcfdhe"`

---

## Constraints

- `1 <= s.length <= 100`
- `s` consists only of lowercase English letters and digits.
- Lowercase English letters are present at even indices.
- Digits are present at odd indices.
- `shift(s[i - 1], s[i]) <= 'z'` for all odd indices `i`.