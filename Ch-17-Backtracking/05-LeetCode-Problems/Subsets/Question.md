# **78. Subsets**

**Difficulty:** Medium\
**Topics:** Array, Recursion, Backtracking, Bit Manipulation\
**Problem Link:** [LeetCode – 78. Subsets](https://leetcode.com/problems/subsets/?utm_source=chatgpt.com)

## **Problem Statement**

You are given an integer array `nums` consisting of **unique elements**.

Your task is to return all possible subsets of the given array, also known as its **Power Set**.

A subset is a collection of elements selected from the original array. It can contain:

- No elements (empty subset).
- A single element.
- Multiple elements.
- All elements of the original array.

The returned solution must not contain duplicate subsets. You can return the subsets in any order.

## **What is a Subset?**

A subset is a collection in which every element belongs to the original set.

For example, consider the following array:

```
nums = [1, 2, 3]
```

All possible subsets are:

| Subset type            | Possible subsets          |
| ---------------------- | ------------------------- |
| Empty subset           | `[]`                      |
| Single-element subsets | `[1]`, `[2]`, `[3]`       |
| Two-element subsets    | `[1,2]`, `[1,3]`, `[2,3]` |
| Three-element subset   | `[1,2,3]`                 |

Therefore, the complete power set is:

```
[
    [],
    [1],
    [2],
    [3],
    [1, 2],
    [1, 3],
    [2, 3],
    [1, 2, 3]
]
```

## **What is a Power Set?**

The Power Set of a set is the collection of all its possible subsets, including the empty set and the original set itself.

If an array contains `n` unique elements, the total number of possible subsets is:

\\[ \text{Total Subsets} = 2^n \\]

| Number of elements (n) | Total possible subsets |
| ---------------------- | ---------------------- |
| 1                      | 2                      |
| 2                      | 4                      |
| 3                      | 8                      |
| 4                      | 16                     |
| 5                      | 32                     |
| 10                     | 1024                   |

## **Important Conditions**

1. All elements in the input array are unique.
2. The empty subset `[]` must always be included.
3. The complete original array must also be included as a subset.
4. Every possible subset must appear exactly once.
5. An element cannot be selected more than once within a subset.
6. The order of subsets in the final output does not matter.
7. Different arrangements of the same elements represent the same subset. For example, `[1,2]` and `[2,1]` are considered the same subset.

## **Example 1**

**Input:**

```
nums = [1, 2, 3]
```

**Output:**

```
[[], [1], [2], [1,2], [3], [1,3], [2,3], [1,2,3]]
```

**Explanation:**

The input array contains three unique elements.

Therefore, there are eight possible subsets.

\\[ 2^3 = 8 \\]

Original array

## **1**

## **2**

## **3**

0 elements

[]

1 element

[1]

[2]

[3]

2 elements

[1, 2]

[1, 3]

[2, 3]

3 elements

[1, 2, 3]

Total: 8 unique subsets

## **Example 2**

**Input:**

```
nums = [0]
```

**Output:**

```
[[], [0]]
```

**Explanation:**

The array contains only one element. Therefore, there are two possible subsets:

- — Empty subset.
- `[0]` — Subset containing the original element.

## **Example 3**

**Input:**

```
nums = [1, 2]
```

**Output:**

```
[[], [1], [2], [1,2]]
```

**Explanation:**

There are two unique elements, resulting in four possible subsets.

## **Example 4**

**Input:**

```
nums = [-1, 0, 1]
```

**Output:**

```
[
    [],
    [-1],
    [0],
    [1],
    [-1, 0],
    [-1, 1],
    [0, 1],
    [-1, 0, 1]
]
```

**Explanation:**

The array contains negative, zero, and positive integers. All eight possible subsets must be returned.

## **Example 5**

**Input:**

```
nums = [1, 2, 3, 4]
```

**Output:**

```
[
    [],
    [1],
    [2],
    [3],
    [4],
    [1, 2],
    [1, 3],
    [1, 4],
    [2, 3],
    [2, 4],
    [3, 4],
    [1, 2, 3],
    [1, 2, 4],
    [1, 3, 4],
    [2, 3, 4],
    [1, 2, 3, 4]
]
```

**Explanation:**

The array contains four unique elements, resulting in 16 possible subsets.

## **Constraints**

- `1 <= nums.length <= 10`
- `-10 <= nums[i] <= 10`
- All elements of `nums` are unique.
- The output must not contain duplicate subsets.
- The subsets can be returned in any order.

