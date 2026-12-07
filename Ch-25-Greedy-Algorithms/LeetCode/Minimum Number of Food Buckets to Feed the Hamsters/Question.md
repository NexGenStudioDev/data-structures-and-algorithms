
# 2086. Minimum Number of Food Buckets to Feed the Hamsters

**Difficulty:** Medium  
**Topics:** String, Greedy  
**Problem Link:** [LeetCode 2086](https://leetcode.com/problems/minimum-number-of-food-buckets-to-feed-the-hamsters/)

---

## Problem Statement

You are given a **0-indexed string** `hamsters`, where `hamsters[i]` is either:

- `'H'` — A hamster is present at index `i`.
- `'.'` — An empty position where a food bucket can be placed.

You need to place food buckets at empty positions to feed all the hamsters.

A hamster at index `i` can be fed if there is at least one food bucket at:

- Index `i - 1` (immediate left), or
- Index `i + 1` (immediate right).

A single food bucket can feed two hamsters if both are immediately adjacent to it.

Return the **minimum number of food buckets** required to feed all the hamsters, or `-1` if it is impossible to feed all of them.

---

## Example 1

![Example 1](https://assets.leetcode.com/uploads/2022/11/01/example1.png)

**Input:**
```text
hamsters = "H..H"
```

**Output:**
```text
2
```

**Explanation:**

Place two food buckets at indices `1` and `2`.

```text
Index:    0    1    2    3

Before: [ H ][ . ][ . ][ H ]

After:  [ H ][ B ][ B ][ H ]
           ←────┘    └────→
```

A single food bucket cannot feed both hamsters. Therefore, the minimum number of buckets required is `2`.

---

## Example 2

![Example 2](https://assets.leetcode.com/uploads/2022/11/01/example2.png)

**Input:**
```text
hamsters = ".H.H."
```

**Output:**
```text
1
```

**Explanation:**

Place one food bucket at index `2`.

```text
Index:    0    1    2    3    4

Before: [ . ][ H ][ . ][ H ][ . ]

After:  [ . ][ H ][ B ][ H ][ . ]
                ←────┴────→
```

Both hamsters at indices `1` and `3` can share the same food bucket.

Therefore, the minimum number of buckets required is `1`.

---

## Example 3

![Example 3](https://assets.leetcode.com/uploads/2022/11/01/example3.png)

**Input:**
```text
hamsters = ".HHH."
```

**Output:**
```text
-1
```

**Explanation:**

Even if we place food buckets at every empty position, the hamster at index `2` cannot be fed.

```text
Index:    0    1    2    3    4

Before: [ . ][ H ][ H ][ H ][ . ]

After:  [ B ][ H ][ H ][ H ][ B ]
           └────→   ✗   ←────┘
                    ↑
              Unfed hamster
```

The middle hamster has no adjacent empty position where a food bucket can be placed.

Therefore, return `-1`.

---

## Constraints

- `1 <= hamsters.length <= 10^5`
- `hamsters[i]` is either `'H'` or `'.'`.
