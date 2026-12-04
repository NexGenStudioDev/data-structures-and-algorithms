# [**219. Contains Duplicate II**](https://leetcode.com/problems/contains-duplicate-ii/?utm_source=chatgpt.com)

**Difficulty:** Easy\
**Topics:** Array, Hash Table, Sliding Window

## **Problem Statement**

Given an integer array `nums` and an integer `k`, return `true` if there are two **distinct indices** `i` and `j` in the array such that:

- `nums[i] == nums[j]` — Both elements have the same value.
- `abs(i - j) <= k` — The absolute difference between their indices is less than or equal to `k`.

If no such pair of indices exists, return `false`.

In simple words, you need to determine whether the array contains duplicate elements within a maximum index distance of `k`.

**Note:** Finding duplicate elements alone is not sufficient. Their index distance must also satisfy the given condition.

## **Example 1**

**Input:**

```
nums = [1, 2, 3, 1], k = 3
```

**Output:**

```
true
```

**Explanation:**

```
Index:   0   1   2   3
nums:   [1,  2,  3,  1]
         ↑           ↑
         i           j
```

The element `1` appears at indices `0` and `3`.

- `nums[0] == nums[3]`
- `abs(0 - 3) = 3`
- `3 <= k`

Both conditions are satisfied. Therefore, return `true`.

## **Example 2**

**Input:**

```
nums = [1, 0, 1, 1], k = 1
```

**Output:**

```
true
```

**Explanation:**

```
Index:   0   1   2   3
nums:   [1,  0,  1,  1]
                 ↑   ↑
                 i   j
```

The element `1` appears at indices `2` and `3`.

- `nums[2] == nums[3]`
- `abs(2 - 3) = 1`
- `1 <= k`

Both conditions are satisfied. Therefore, return `true`.

## **Example 3**

**Input:**

```
nums = [1, 2, 3, 1, 2, 3], k = 2
```

**Output:**

```
false
```

**Explanation:**

```
Index:   0   1   2   3   4   5
nums:   [1,  2,  3,  1,  2,  3]
```

Although the array contains duplicate elements, none of them satisfy the required index distance.

| Duplicate element | Index i | Index j | Absolute distance | Valid |
| ----------------- | ------- | ------- | ----------------- | ----- |
| 1                 | 0       | 3       | 3                 | No    |
| 2                 | 1       | 4       | 3                 | No    |
| 3                 | 2       | 5       | 3                 | No    |

Every duplicate pair has an index distance greater than `k = 2`.

Therefore, return `false`.

## **Constraints**

- \\(1 \leq \text{nums.length} \leq 10^5\\)
- \\(-10^9 \leq \text{nums[i]} \leq 10^9\\)
- \\(0 \leq k \leq 10^5\\)

## **Important Points**

- The two indices must be different (`i != j`).
- Both elements must have the same value.
- The distance is calculated using indices, not element values.
- An index distance exactly equal to `k` is valid.
- The array may contain positive numbers, negative numbers and zero.
- If `k = 0`, no valid pair can exist because the indices must be distinct.
- Return a boolean value (`true` or `false`), not the indices or elements.

## **Function Signature**

```
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
var containsNearbyDuplicate = function(nums, k) {

};
```