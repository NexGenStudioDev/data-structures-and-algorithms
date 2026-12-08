# Intuition

We are given a zero-indexed integer array `nums`. Our task is to find the index where the absolute difference between the left average and the right average is minimum.

At every index `i`, divide the array into two parts:

- **Left Part:** Elements from index `0` to `i`, including the current element.
- **Right Part:** Elements from index `i + 1` to `n - 1`, excluding the current element.

Calculate both rounded-down averages, find their absolute difference, and return the index with the smallest difference.

**Important rules:**

- Round down both averages before finding their difference.
- If the right portion is empty, its average is `0`.
- If multiple indices have the same minimum difference, return the smallest index.
- Return the index, not the difference.

## 1. What Is an Average?

An average is the sum of all elements divided by the number of elements.

### Mathematical Formula

![Screenshot_20261208_193738.png](https://assets.leetcode.com/users/images/82e15ea2-39aa-4faa-8e5f-7253786f00c6_1796738928.5230334.png)

$$Average=\frac{Sum}{Count}$$

For example:

```text
nums = [2, 5, 3]
Sum = 2 + 5 + 3 = 10
Count = 3
```

$$Average=\frac{2+5+3}{3}=\frac{10}{3}=3.333\ldots$$

However, according to this problem, we must round down the average to an integer.

![Screenshot_20261208_193943.png](https://assets.leetcode.com/users/images/b5a6a9e0-2e96-427f-9a94-bc192afad75c_1796739072.7350135.png)

```javascript
Math.floor(10 / 3) // 3
```

| Number | Math.floor() | Math.round() |
|---|---|---|
| 3.2 | 3 | 3 |
| 3.5 | 3 | 4 |
| 3.9 | 3 | 4 |

Use `Math.floor()`, not `Math.round()` or the remainder operator `%`.

## 2. Understanding the Left and Right Portions

![2e8bc06d-e2a8-4d7c-af2c-1e39d3d39ff0.png](https://assets.leetcode.com/users/images/bd3d804d-be7d-4d9c-abd0-60c8dec3fb9e_1796739335.491262.png)

```text
nums = [2, 5, 3, 9, 5, 3]
n = 6
Index:    0   1   2     3   4   5
        +---+---+---+ +---+---+---+
Array:  | 2 | 5 | 3 | | 9 | 5 | 3 |
        +---+---+---+ +---+---+---+
                  ^
                  i = 2
          Left Part     Right Part
          Sum = 10      Sum = 17
          Count = 3     Count = 3
```

At index `2`, the left portion is `[2, 5, 3]` and the right portion is `[9, 5, 3]`. The current element belongs only to the left portion.

## 3. Formula for Left Average

The left sum includes every element from index `0` to `i`.

$$LeftSum=\sum_{k=0}^{i}nums[k]$$

Since indexing starts at zero and the current element is included, the left portion contains `i + 1` elements.

![Screenshot_20261208_172947.png](https://assets.leetcode.com/users/images/ec1817c7-a2d9-48f6-8eeb-fecab5fadb65_1796738739.3375452.png)

```text
Index:       0  1  2  3  4  5
Left Count:  1  2  3  4  5  6
```

$$\boxed{LeftAvg=\left\lfloor\frac{LeftSum}{i+1}\right\rfloor}$$

At index `2`:

```text
LeftSum = 2 + 5 + 3 = 10
LeftCount = 2 + 1 = 3
LeftAvg = floor(10 / 3) = 3
```

$$LeftAvg=\left\lfloor\frac{2+5+3}{2+1}\right\rfloor=3$$

```javascript
let LeftAvg = Math.floor(LeftSum / (i + 1))
```

### Left Average Edge Case

At the first index, `i = 0`, the left count is `0 + 1 = 1`. At the last index, the left count is `n`. The left portion always contains at least one element during traversal, so its denominator never becomes zero. No special division-by-zero condition is required for the left average.

## 4. Formula for Right Average

The right portion starts at index `i + 1` and ends at index `n - 1`.

$$RightSum=\sum_{k=i+1}^{n-1}nums[k]$$

Since the total number of elements is `n` and the left portion contains `i + 1` elements:

![Screenshot_20261208_173044.png](https://assets.leetcode.com/users/images/a6f4ca33-0bb3-4564-a2de-06ea261ad61a_1796739457.0298903.png)

$$RightCount=n-(i+1)=n-i-1$$

```text
Index:        0  1  2  3  4  5
Left Count:   1  2  3  4  5  6
Right Count:  5  4  3  2  1  0
```

When the right portion is non-empty:

$$\boxed{RightAvg=\left\lfloor\frac{RightSum}{n-i-1}\right\rfloor}$$

At index `2`:

$$RightAvg=\left\lfloor\frac{9+5+3}{6-2-1}\right\rfloor=5$$

```text
RightSum = 9 + 5 + 3 = 17
RightCount = 6 - 2 - 1 = 3
RightAvg = floor(17 / 3) = 5
```

### Special Case: Last Index

When `i = n - 1`, the right count becomes zero. Division by zero is undefined, so according to the problem statement, the right average is `0`.

$$RightAvg=\begin{cases}\left\lfloor\frac{RightSum}{n-i-1}\right\rfloor & i<n-1\\0 & i=n-1\end{cases}$$

```text
At i = 5:
Left Part  = [2, 5, 3, 9, 5, 3]
Right Part = []
LeftSum = 27
RightSum = 0
LeftCount = 6
RightCount = 6 - 5 - 1 = 0
LeftAvg = floor(27 / 6) = 4
RightAvg = 0 (as required by the problem)
```

Without the special condition, `Math.floor(0 / 0)` returns `NaN` in JavaScript. This is not an array out-of-bounds error: index `5` is valid. The issue is the zero denominator.

```javascript
let RightAvg = 0
if (len - i - 1 !== 0) {
    RightAvg = Math.floor(Totalsum / (len - i - 1))
}
```

Here `Totalsum` stores the remaining right sum after subtracting the current element. If the right count is nonzero, calculate the average; otherwise, keep it at zero. A right sum of zero does not necessarily mean that the right part is empty: `[0, 0]` has a sum of zero but a count of two.

## 5. Absolute Average Difference

![Screenshot_20261208_172051.png](https://assets.leetcode.com/users/images/3d31732c-b8f4-4345-898f-e489910cd890_1796738725.2700365.png)

$$Difference=|LeftAvg-RightAvg|$$

At index `2`:

$$Difference=|3-5|=2$$

We use `Math.abs()` because the absolute difference must be non-negative. Both averages must be rounded down **before** calculating their difference.

```javascript
let Difference = Math.abs(LeftAvg - RightAvg)
```

## 6. Complete Mathematical Observation

| Index | LeftSum | RightSum | LeftCount | RightCount | LeftAvg | RightAvg | Difference |
|---|---|---|---|---|---|---|---|
| 0 | 2 | 25 | 1 | 5 | 2 | 5 | 3 |
| 1 | 7 | 20 | 2 | 4 | 3 | 5 | 2 |
| 2 | 10 | 17 | 3 | 3 | 3 | 5 | 2 |
| **3** | **19** | **8** | **4** | **2** | **4** | **4** | **0** |
| 4 | 24 | 3 | 5 | 1 | 4 | 3 | 1 |
| 5 | 27 | 0 | 6 | 0 | 4 | 0 | 4 |

The smallest difference is `0`, found at index `3`. Therefore, return `3`.

---

# Approach 1: Brute Force

The simplest approach is to calculate the left sum and right sum separately for every index.

For example:

```text
nums = [2, 5, 3, 9, 5, 3]

i = 0

LeftSum  = 2
RightSum = 5 + 3 + 9 + 5 + 3

i = 1

LeftSum  = 2 + 5
RightSum = 3 + 9 + 5 + 3

i = 2

LeftSum  = 2 + 5 + 3
RightSum = 9 + 5 + 3
```

## What Is the Problem?

We are calculating the sum of the same elements multiple times.

For every index, we need O(n) operations to calculate both sums.

There are `n` indices.

Therefore:

- Time Complexity: O(n²)
- Space Complexity: O(1)

We can optimize this using Running Prefix Sum.

---

# Approach 2: Optimal Running Prefix Sum

## How Should We Think?

Instead of calculating both sums again and again, we can reuse the previously calculated sums.

Whenever we move to the next index:

- Add the current element to `LeftSum`.
- Remove the current element from the remaining right sum.

This means we only need to calculate the total sum once.

## Visual Representation

```text
Initial State:

Left Part       Right Part

   []        [2, 5, 3, 9, 5, 3]

LeftSum = 0
RightSum = 27
```

After processing index `0`:

```text
Left Part       Right Part

   [2]        [5, 3, 9, 5, 3]

LeftSum  = 0 + 2  = 2
RightSum = 27 - 2 = 25
```

After processing index `1`:

```text
Left Part       Right Part

  [2, 5]       [3, 9, 5, 3]

LeftSum  = 2 + 5  = 7
RightSum = 25 - 5 = 20
```

After processing index `2`:

```text
Left Part       Right Part

 [2, 5, 3]       [9, 5, 3]

LeftSum  = 7 + 3  = 10
RightSum = 20 - 3 = 17
```

We are simply transferring the current element from the right sum to the left sum.

```javascript
Totalsum -= nums[i]

LeftSum += nums[i]
```

The original array remains unchanged.

---

# Step-by-Step Algorithm

## Step 1: Initialize Variables

```javascript
let Totalsum = 0
let len = nums.length
let min = Infinity
```

| Variable | Purpose |
|----------|---------|
| Totalsum | Initially stores the total sum, then the remaining right sum |
| len | Length of the array |
| min | Minimum difference found so far |
| LeftSum | Running sum of the left part |
| idx | Index having the minimum difference |

### Why Infinity?

Initially, we do not know the minimum difference.

By using `Infinity`, the first calculated difference will always be smaller.

```text
Difference = 3
min = Infinity

3 < Infinity → true

min = 3
```

---

## Step 2: Calculate the Total Sum

```javascript
for (let j = 0; j < len; j++) {
    Totalsum += nums[j]
}
```

For the given array:

```text
Totalsum = 2 + 5 + 3 + 9 + 5 + 3
         = 27
```

Now we have the sum of the entire array.

---

## Step 3: Initialize LeftSum and Index

```javascript
let LeftSum = 0
let idx = 0
```

Initially, the left part is empty.

Therefore, `LeftSum = 0`.

The variable `idx` will store our answer.

---

## Step 4: Update Both Sums

```javascript
for (let i = 0; i < len; i++) {

    Totalsum -= nums[i]

    LeftSum += nums[i]
}
```

For every iteration:

```javascript
Totalsum -= nums[i]
```

Removes the current element from the right part.

```javascript
LeftSum += nums[i]
```

Adds the current element to the left part.

Why?

Because the current element belongs to the left part, not the right part.

---

## Step 5: Calculate Left Average

```javascript
let LeftAvg = Math.floor(LeftSum / (i + 1))
```

We divide `LeftSum` by `i + 1` because the current element is included in the left part.

For example:

```text
i = 2

LeftSum = 10

LeftCount = i + 1
          = 3

LeftAvg = floor(10 / 3)
        = 3
```

---

## Step 6: Calculate Right Average

```javascript
let RightAvg = 0

if (len - i - 1 !== 0) {
    RightAvg = Math.floor(Totalsum / (len - i - 1))
}
```

### Why Initialize RightAvg With Zero?

Because when we reach the last index, there are no elements on the right side.

Consider:

```text
nums = [2, 5, 3, 9, 5, 3]

Index:   0   1   2   3   4   5
Array:  [2,  5,  3,  9,  5,  3]
                             ↑
                           i = 5

Left Part  = [2, 5, 3, 9, 5, 3]

Right Part = []
```

Now:

```text
len = 6
i = 5

RightCount = len - i - 1
           = 6 - 5 - 1
           = 0

RightSum = 0
```

Without the condition:

```javascript
RightAvg = Math.floor(0 / 0)
```

JavaScript returns:

```text
NaN
```

### Is This an Array Out-of-Bounds Error?

No.

Our loop is completely correct:

```javascript
for (let i = 0; i < len; i++)
```

The valid indices are:

```text
0, 1, 2, 3, 4, 5
```

The problem is not array indexing.

The problem is that we are dividing zero by zero.

```text
0 / 0 = NaN
```

According to the question, the average of an empty right part must be zero.

That is why we write:

```javascript
let RightAvg = 0
```

Then we check:

```javascript
if (len - i - 1 !== 0)
```

Meaning:

```text
Are there any elements on the right side?

YES → Calculate RightAvg.

NO  → Keep RightAvg = 0.
```

### Why Not Change the Loop Condition?

Suppose we change our loop to:

```javascript
for (let i = 0; i < len - 1; i++)
```

This avoids division by zero, but it also skips the last index.

The last index can be the correct answer.

For example:

```text
nums = [0, 1]

Index 0:
LeftAvg  = 0
RightAvg = 1
Difference = 1

Index 1:
LeftAvg  = 0
RightAvg = 0
Difference = 0
```

Correct answer:

```text
1
```

If we skip the last index, we will get the wrong answer.

Therefore, we must visit every index and handle the empty right part separately.

---

## Step 7: Calculate Absolute Difference

```javascript
let Difference = Math.abs(LeftAvg - RightAvg)
```

We use `Math.abs()` because the difference must always be non-negative.

Example:

```text
LeftAvg  = 3
RightAvg = 5

Difference = Math.abs(3 - 5)
           = Math.abs(-2)
           = 2
```

---

## Step 8: Update Minimum Difference

```javascript
if (Difference < min) {
    min = Difference
    idx = i
}
```

Whenever we find a smaller difference, we update both the minimum difference and its index.

### Why Use < Instead of <=?

Suppose:

```text
Index 1 → Difference = 2
Index 2 → Difference = 2
```

Both indices have the same difference.

The question asks us to return the smallest index.

By using:

```javascript
Difference < min
```

We preserve the earlier index.

---

## Step 9: Return the Answer

```javascript
return idx
```

We return the index having the minimum average difference, not the difference itself.

---

# Dry Run

## Input

```javascript
nums = [2, 5, 3, 9, 5, 3]
```

## Initial State

```text
len      = 6
Totalsum = 27
LeftSum  = 0
min      = Infinity
idx      = 0
```

---

## Iteration 1: i = 0

```text
[2] | [5, 3, 9, 5, 3]
 ↑
 i
```

```text
nums[i] = 2

LeftSum  = 0 + 2  = 2
Totalsum = 27 - 2 = 25

LeftAvg  = floor(2 / 1)  = 2
RightAvg = floor(25 / 5) = 5

Difference = |2 - 5|
           = 3
```

Minimum check:

```text
3 < Infinity → true

min = 3
idx = 0
```

---

## Iteration 2: i = 1

```text
[2, 5] | [3, 9, 5, 3]
    ↑
    i
```

```text
nums[i] = 5

LeftSum  = 2 + 5  = 7
Totalsum = 25 - 5 = 20

LeftAvg  = floor(7 / 2)  = 3
RightAvg = floor(20 / 4) = 5

Difference = |3 - 5|
           = 2
```

Minimum check:

```text
2 < 3 → true

min = 2
idx = 1
```

---

## Iteration 3: i = 2

```text
[2, 5, 3] | [9, 5, 3]
       ↑
       i
```

```text
nums[i] = 3

LeftSum  = 7 + 3  = 10
Totalsum = 20 - 3 = 17

LeftAvg  = floor(10 / 3) = 3
RightAvg = floor(17 / 3) = 5

Difference = |3 - 5|
           = 2
```

Minimum check:

```text
2 < 2 → false

min = 2
idx = 1
```

We do not update the index because the previous index is smaller.

---

## Iteration 4: i = 3

```text
[2, 5, 3, 9] | [5, 3]
          ↑
          i
```

```text
nums[i] = 9

LeftSum  = 10 + 9 = 19
Totalsum = 17 - 9 = 8

LeftAvg  = floor(19 / 4) = 4
RightAvg = floor(8 / 2)  = 4

Difference = |4 - 4|
           = 0
```

Minimum check:

```text
0 < 2 → true

min = 0
idx = 3
```

---

## Iteration 5: i = 4

```text
[2, 5, 3, 9, 5] | [3]
             ↑
             i
```

```text
nums[i] = 5

LeftSum  = 19 + 5 = 24
Totalsum = 8 - 5  = 3

LeftAvg  = floor(24 / 5) = 4
RightAvg = floor(3 / 1)  = 3

Difference = |4 - 3|
           = 1
```

Minimum check:

```text
1 < 0 → false

min = 0
idx = 3
```

---

## Iteration 6: i = 5 (Edge Case)

```text
[2, 5, 3, 9, 5, 3] | []
                ↑
                i
```

```text
nums[i] = 3

LeftSum  = 24 + 3 = 27
Totalsum = 3 - 3  = 0

LeftAvg = floor(27 / 6)
        = 4

RightCount = 6 - 5 - 1
           = 0
```

Since there are no elements on the right side:

```text
RightAvg = 0

Difference = |4 - 0|
           = 4
```

Minimum check:

```text
4 < 0 → false

min = 0
idx = 3
```

---

## Complete Dry Run Table

| i | nums[i] | LeftSum | RightSum | LeftAvg | RightAvg | Difference | min | idx |
|---|---------|---------|----------|---------|----------|------------|-----|-----|
| 0 | 2 | 2 | 25 | 2 | 5 | 3 | 3 | 0 |
| 1 | 5 | 7 | 20 | 3 | 5 | 2 | 2 | 1 |
| 2 | 3 | 10 | 17 | 3 | 5 | 2 | 2 | 1 |
| **3** | **9** | **19** | **8** | **4** | **4** | **0** | **0** | **3** |
| 4 | 5 | 24 | 3 | 4 | 3 | 1 | 0 | 3 |
| 5 | 3 | 27 | 0 | 4 | 0 | 4 | 0 | 3 |

## Final Output

```text
Minimum Difference = 0

Answer Index = 3
```

---

# Code

## JavaScript — Optimal Solution

[JavaScript source](../code/index.js) · [Problem statement](../README.md)

```javascript
/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumAverageDifference = function (nums) {

    let Totalsum = 0
    let len = nums.length
    let min = Infinity

    // Calculate the total sum
    for (let j = 0; j < len; j++) {
        Totalsum += nums[j]
    }

    let LeftSum = 0
    let idx = 0

    for (let i = 0; i < len; i++) {

        // Remove current element from right sum
        Totalsum -= nums[i]

        // Add current element to left sum
        LeftSum += nums[i]

        // Calculate left average
        let LeftAvg = Math.floor(LeftSum / (i + 1))

        // Handle empty right part
        let RightAvg = 0

        if (len - i - 1 !== 0) {
            RightAvg = Math.floor(Totalsum / (len - i - 1))
        }

        // Calculate absolute difference
        let Difference = Math.abs(LeftAvg - RightAvg)

        // Update minimum difference and index
        if (Difference < min) {
            min = Difference
            idx = i
        }
    }

    return idx
};
```

---

# Proof of Correctness

At every index:

1. `LeftSum` contains the sum of all elements from index `0` to `i`.
2. `Totalsum` contains the sum of all elements after index `i`.
3. We calculate both averages using their correct element counts.
4. We calculate the absolute difference between both averages.
5. We update the answer only when a smaller difference is found.

Since we visit every index, we cannot miss the minimum difference.

Since we use a strict less-than condition, the smallest index is preserved when differences are equal.

Therefore, the algorithm returns the correct answer.

---

# Edge Cases

## Case 1: Single Element

```javascript
nums = [0]
```

```text
LeftAvg  = 0
RightAvg = 0

Difference = 0

Output = 0
```

## Case 2: All Elements Are Zero

```javascript
nums = [0, 0, 0]
```

Every index has a difference of zero.

Return the smallest index.

```text
Output = 0
```

## Case 3: All Elements Are Identical

```javascript
nums = [5, 5, 5]
```

```text
Index 0 → Difference = 0
Index 1 → Difference = 0
Index 2 → Difference = 5

Output = 0
```

## Case 4: Last Index Is the Answer

```javascript
nums = [0, 1]
```

| Index | LeftAvg | RightAvg | Difference |
|-------|---------|----------|------------|
| 0 | 0 | 1 | 1 |
| 1 | 0 | 0 | 0 |

```text
Output = 1
```

## Case 5: Large Input Values

The total sum can become larger than the range of a 32-bit integer.

JavaScript's `Number` can safely store the sums required by this problem.

In C++, use `long long` for storing running sums.

---

# Complexity Analysis

## Time Complexity: O(n)

We use two separate loops.

First loop:

```javascript
for (let j = 0; j < len; j++)
```

Calculates the total sum.

Time complexity: O(n)

Second loop:

```javascript
for (let i = 0; i < len; i++)
```

Calculates both averages and their difference.

Time complexity: O(n)

Therefore:

```text
O(n) + O(n)
= O(2n)
= O(n)
```

Both loops are separate, not nested.

Therefore, the time complexity is O(n), not O(n²).

## Space Complexity: O(1)

We only use a fixed number of variables.

```text
Totalsum
LeftSum
LeftAvg
RightAvg
Difference
min
idx
len
```

We do not create any additional arrays.

Therefore, the auxiliary space complexity is O(1).

## Approach Comparison

| Approach | Time | Space |
|----------|------|-------|
| Brute Force | O(n²) | O(1) |
| Prefix Sum Array | O(n) | O(n) |
| Prefix and Suffix Arrays | O(n) | O(n) |
| Running Prefix Sum | O(n) | O(1) |

---

# Common Mistakes

| Incorrect | Correct |
|-----------|---------|
| `LeftSum / i` | `LeftSum / (i + 1)` |
| `Totalsum / len - i - 1` | `Totalsum / (len - i - 1)` |
| Using `%` for average | Use `/` |
| Using `Math.round()` | Use `Math.floor()` |
| Dividing by zero | Set `RightAvg = 0` when empty |
| Skipping the last index | Traverse every index |
| `LeftAvg - RightAvg` | `Math.abs(LeftAvg - RightAvg)` |
| `Difference <= min` | `Difference < min` |
| `min = 0` | `min = Infinity` |
| Returning `min` | Return `idx` |

---


# Key Takeaways

- Calculate the total sum only once.
- Reuse previously calculated sums.
- Add the current element to the left sum.
- Remove the current element from the right sum.
- Always handle division by zero.
- Never skip a valid index.
- Use a strict less-than condition to preserve the smallest index.
- Avoid unnecessary arrays when running variables are sufficient.
