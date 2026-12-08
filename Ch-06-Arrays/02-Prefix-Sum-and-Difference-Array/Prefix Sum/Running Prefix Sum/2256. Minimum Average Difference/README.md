
# 2256. Minimum Average Difference

**Difficulty:** Medium\
**Data Structure:** Array\
**Pattern:** Prefix Sum\
**Problem Link:** [LeetCode 2256 - Minimum Average Difference](https://leetcode.com/problems/minimum-average-difference/)

[Solution walkthrough](./docs/Approc1.md) · [JavaScript source](./code/index.js)

---

## Problem Statement

You are given a **0-indexed integer array** `nums` of length `n`.

For every index `i`, the array can be divided into two portions: a left portion and a right portion.

- **Left Portion:** Contains all elements from index `0` to index `i`, including the current element.
- **Right Portion:** Contains all elements from index `i + 1` to index `n - 1`, excluding the current element.

The **average difference** at index `i` is defined as the absolute difference between the average of the left portion and the average of the right portion.

Both averages must be rounded down to integers before calculating their difference.

Your task is to return the index where this average difference is minimum.

If multiple indices have the same minimum average difference, return the smallest index among them.

---

## Input and Output

| Parameter | Data Type | Description |
|-----------|-----------|-------------|
| `nums` | Integer Array | The given array of non-negative integers |
| `n` | Integer | Total number of elements in the array |
| Return Value | Integer | The smallest index having the minimum average difference |

---

## Understanding the Array Division

Consider the following array:

```text
nums = [2, 5, 3, 9, 5, 3]
n = 6
```

Suppose the current index is `i = 2`.

```text
Index:    0   1   2     3   4   5
        +---+---+---+ +---+---+---+
Array:  | 2 | 5 | 3 | | 9 | 5 | 3 |
        +---+---+---+ +---+---+---+
                  ↑
                i = 2

        <--- Left --> <--- Right -->

          Sum = 10      Sum = 17
          Count = 3     Count = 3
```

The array is divided into:

```text
Left Portion  = [2, 5, 3]
Right Portion = [9, 5, 3]
```

### Left Portion

- Starting index: `0`
- Ending index: `i`
- Number of elements: `i + 1`
- Includes the current element.

### Right Portion

- Starting index: `i + 1`
- Ending index: `n - 1`
- Number of elements: `n - i - 1`
- Excludes the current element.

The current element belongs only to the left portion.

---

## Mathematical Definitions

### 1. What Is an Average?

An average represents the sum of all elements divided by the total number of elements.

$$
\boxed{
Average=\frac{Sum\ of\ Elements}{Number\ of\ Elements}
}
$$

For example:

```text
Elements = [2, 5, 3]

Sum   = 2 + 5 + 3 = 10
Count = 3
```

$$
Average=\frac{10}{3}=3.333...
$$

According to this problem, the average must be rounded down to an integer.

$$
\lfloor3.333...\rfloor=3
$$

---

### 2. What Does Rounding Down Mean?

Rounding down means finding the greatest integer that is less than or equal to the original number.

It is also known as the **floor operation**.

| Original Value | Rounded Down Value |
|----------------|--------------------|
| 2.1 | 2 |
| 3.5 | 3 |
| 3.99 | 3 |
| 4.75 | 4 |
| 5.0 | 5 |

For example:

$$
\left\lfloor\frac{17}{3}\right\rfloor
=\lfloor5.666...\rfloor
=5
$$

Both averages must be rounded down separately before calculating their absolute difference.

---

### 3. What Is the Left Average?

The left average is the rounded-down average of all elements from index `0` to index `i`.

$$
\boxed{
LeftAvg=\left\lfloor
\frac{LeftSum}{i+1}
\right\rfloor
}
$$

For example, at index `2`:

```text
Left Portion = [2, 5, 3]

LeftSum   = 10
LeftCount = 3
```

$$
LeftAvg=\left\lfloor\frac{10}{3}\right\rfloor=3
$$

---

### 4. What Is the Right Average?

The right average is the rounded-down average of all elements after the current index.

$$
\boxed{
RightAvg=\left\lfloor
\frac{RightSum}{n-i-1}
\right\rfloor
}
$$

This formula applies only when the right portion is not empty.

For example, at index `2`:

```text
Right Portion = [9, 5, 3]

RightSum   = 17
RightCount = 3
```

$$
RightAvg=\left\lfloor\frac{17}{3}\right\rfloor=5
$$

---

### 5. What Is an Absolute Difference?

The absolute difference represents the numerical distance between two numbers.

$$
\boxed{AbsoluteDifference=|a-b|}
$$

For example:

| First Number | Second Number | Absolute Difference |
|--------------|---------------|---------------------|
| 3 | 5 | 2 |
| 5 | 3 | 2 |
| 4 | 4 | 0 |
| 0 | 5 | 5 |

The absolute difference is always non-negative.

---

### 6. What Is an Average Difference?

The average difference at an index is the absolute difference between its left average and right average.

$$
\boxed{AverageDifference=|LeftAvg-RightAvg|}
$$

For example:

```text
LeftAvg  = 3
RightAvg = 5
```

$$
AverageDifference=|3-5|=2
$$

---

## Important Rules

The following conditions must be satisfied:

1. The array uses zero-based indexing.
2. Every index from `0` to `n - 1` is a valid candidate.
3. The current element must belong to the left portion.
4. The right portion must exclude the current element.
5. Both averages must be rounded down individually.
6. The difference between both averages must be absolute.
7. The average of an empty portion is defined as `0`.
8. If multiple indices have the same minimum difference, return the smallest index.
9. Return the index, not the minimum average difference.

---

## Special Case: Empty Right Portion

When the current index is the last index of the array, the entire array belongs to the left portion.

```text
nums = [2, 5, 3, 9, 5, 3]

Index:    0   1   2   3   4   5
        +---+---+---+---+---+---+
Array:  | 2 | 5 | 3 | 9 | 5 | 3 |
        +---+---+---+---+---+---+
                              ↑
                            i = 5

        <------- Left Portion ------>

Right Portion = []
```

At this index:

```text
Left Portion  = [2, 5, 3, 9, 5, 3]
Right Portion = []

LeftCount  = 6
RightCount = 0
```

Since there are no elements in the right portion, its average is considered `0` according to the problem statement.

$$
RightAvg=0
$$

The average of an empty portion is a special rule of this problem, not the result of dividing zero by zero.

---

## Example 1

### Input

```text
nums = [2, 5, 3, 9, 5, 3]
```

### Output

```text
3
```

### Explanation

The array contains six elements, and every index represents a different division between the left and right portions.

#### At Index 0

```text
[2] | [5, 3, 9, 5, 3]

LeftSum    = 2
LeftCount  = 1

RightSum   = 25
RightCount = 5
```

$$
LeftAvg=\left\lfloor\frac{2}{1}\right\rfloor=2
$$

$$
RightAvg=\left\lfloor\frac{25}{5}\right\rfloor=5
$$

$$
Difference=|2-5|=3
$$

---

#### At Index 1

```text
[2, 5] | [3, 9, 5, 3]

LeftSum    = 7
LeftCount  = 2

RightSum   = 20
RightCount = 4
```

$$
LeftAvg=\left\lfloor\frac{7}{2}\right\rfloor=3
$$

$$
RightAvg=\left\lfloor\frac{20}{4}\right\rfloor=5
$$

$$
Difference=|3-5|=2
$$

---

#### At Index 2

```text
[2, 5, 3] | [9, 5, 3]

LeftSum    = 10
LeftCount  = 3

RightSum   = 17
RightCount = 3
```

$$
LeftAvg=\left\lfloor\frac{10}{3}\right\rfloor=3
$$

$$
RightAvg=\left\lfloor\frac{17}{3}\right\rfloor=5
$$

$$
Difference=|3-5|=2
$$

---

#### At Index 3

```text
[2, 5, 3, 9] | [5, 3]

LeftSum    = 19
LeftCount  = 4

RightSum   = 8
RightCount = 2
```

$$
LeftAvg=\left\lfloor\frac{19}{4}\right\rfloor=4
$$

$$
RightAvg=\left\lfloor\frac{8}{2}\right\rfloor=4
$$

$$
Difference=|4-4|=0
$$

---

#### At Index 4

```text
[2, 5, 3, 9, 5] | [3]

LeftSum    = 24
LeftCount  = 5

RightSum   = 3
RightCount = 1
```

$$
LeftAvg=\left\lfloor\frac{24}{5}\right\rfloor=4
$$

$$
RightAvg=\left\lfloor\frac{3}{1}\right\rfloor=3
$$

$$
Difference=|4-3|=1
$$

---

#### At Index 5

```text
[2, 5, 3, 9, 5, 3] | []

LeftSum    = 27
LeftCount  = 6

RightSum   = 0
RightCount = 0
```

$$
LeftAvg=\left\lfloor\frac{27}{6}\right\rfloor=4
$$

Since the right portion is empty:

$$
RightAvg=0
$$

$$
Difference=|4-0|=4
$$

---

### Complete Observation Table

| Index | Left Portion | Right Portion | Left Avg | Right Avg | Difference |
|-------|--------------|---------------|----------|-----------|------------|
| 0 | [2] | [5,3,9,5,3] | 2 | 5 | 3 |
| 1 | [2,5] | [3,9,5,3] | 3 | 5 | 2 |
| 2 | [2,5,3] | [9,5,3] | 3 | 5 | 2 |
| **3** | **[2,5,3,9]** | **[5,3]** | **4** | **4** | **0** |
| 4 | [2,5,3,9,5] | [3] | 4 | 3 | 1 |
| 5 | [2,5,3,9,5,3] | [] | 4 | 0 | 4 |

### Visual Representation

```text
Index:       0    1    2    3    4    5

Difference: [3,   2,   2,   0,   1,   4]
                            ↑
                     Minimum Difference
```

The minimum average difference is `0`, which occurs at index `3`.

Therefore, the expected output is `3`.

---

## Example 2

### Input

```text
nums = [0]
```

### Output

```text
0
```

### Explanation

There is only one element in the array.

```text
Index:    0
        +---+
Array:  | 0 |
        +---+
          ↑
        i = 0

Left Portion  = [0]
Right Portion = []
```

The left average is:

$$
LeftAvg=\frac{0}{1}=0
$$

The right portion is empty, so:

$$
RightAvg=0
$$

Therefore:

$$
Difference=|0-0|=0
$$

Since index `0` is the only available index, the expected output is `0`.

---

## Example 3: Multiple Indices With the Same Difference

### Input

```text
nums = [5, 5, 5]
```

### Output

```text
0
```

### Explanation

| Index | Left Avg | Right Avg | Difference |
|-------|----------|-----------|------------|
| 0 | 5 | 5 | 0 |
| 1 | 5 | 5 | 0 |
| 2 | 5 | 0 | 5 |

Both index `0` and index `1` have the same minimum average difference.

Since the problem requires the smallest index, the expected output is `0`.

---

## Example 4: Last Index Is the Correct Answer

### Input

```text
nums = [0, 1]
```

### Output

```text
1
```

### Explanation

| Index | Left Portion | Right Portion | Left Avg | Right Avg | Difference |
|-------|--------------|---------------|----------|-----------|------------|
| 0 | [0] | [1] | 0 | 1 | 1 |
| 1 | [0,1] | [] | 0 | 0 | 0 |

The minimum average difference occurs at the last index.

Therefore, the expected output is `1`.

---

## Constraints

The official problem constraints are:

$$
1\leq nums.length\leq10^5
$$

$$
0\leq nums[i]\leq10^5
$$

### Understanding the Constraints

| Constraint | Meaning |
|------------|---------|
| `nums.length >= 1` | The array is never empty. |
| `nums.length <= 100000` | The array can contain up to 100,000 elements. |
| `nums[i] >= 0` | Negative elements are not allowed. |
| `nums[i] <= 100000` | Each element can have a maximum value of 100,000. |

The array is not necessarily sorted and may contain duplicate values and zeros.

The returned index must satisfy:

$$
0\leq index<n
$$

---

## Additional Test Cases

| Input | Expected Output | Description |
|-------|-----------------|-------------|
| `[0]` | 0 | Single zero element |
| `[7]` | 0 | Single non-zero element |
| `[0,0,0]` | 0 | All elements are zero |
| `[5,5,5]` | 0 | Multiple indices have the minimum difference |
| `[0,1]` | 1 | Last index is the answer |
| `[5,0,10]` | 0 | First index is the answer |
| `[1,0,0]` | 1 | Multiple indices share the minimum difference |
| `[2,5,3,9,5,3]` | 3 | General case |
| `[100000]` | 0 | Maximum allowed element value |

---

## Expected Result

Given a non-empty integer array `nums`, find and return the smallest zero-based index whose absolute difference between the rounded-down left average and rounded-down right average is minimum.

**Remember:** The expected result is an index, not the minimum difference itself.
