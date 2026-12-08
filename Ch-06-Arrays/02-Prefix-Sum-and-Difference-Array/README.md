# Prefix Sum & Difference Array — Complete DSA Notes

A **prefix sum** is a running total. It helps you find the sum of part of an array without adding the same values again for every question.

A **difference array** stores how much values change from one position to the next. When you add amounts to several ranges, you can record where each change starts and stops, then find all the final values in one pass.

For example, in `[2, 4, 1, 7, 3]`, the sum from index `1` through `3` is `12`. To find that sum, take the total through index `3` (`14`) and remove the total before index `1` (`2`). To add `5` to those same positions, mark `+5` at index `1` and `-5` at index `4`. A running total of those marks gives the amount to add at each position.

---

## Start here

If you know arrays and loops, start with [Foundations](#1-foundations), then read [Prefix Sum](#2-what-is-prefix-sum) and [Difference Array](#10-what-is-a-difference-array). Try the [worked checkpoint](#checkpoint--apply-updates-then-answer-queries) before moving on to hash maps and 2D grids.

| What you want to do | Where to begin |
|---|---|
| Sum a range in a fixed array | [Padded prefix sums](#6-prefix-sum-with-an-extra-zero-size-n--1) |
| Add values to several ranges, then read the final array | [Difference array markers](#13-record-an-inclusive-range-add-in-o1) and [overlapping updates](#142-follow-updates-that-share-positions) |
| Count subarrays with a given sum | [Prefix sum and a frequency map](#93-pattern-c--count-subarrays-with-sum-k-prefix-sum--hash-map) |
| Revise before an interview or exam | [Cheat sheet](#22-final-cheat-sheet) and [worked checkpoint](#checkpoint--apply-updates-then-answer-queries) |

This chapter includes runnable [JavaScript](./code/index.js) and [Python](./code/index.py) examples and reusable [C++](./code/index.cpp) functions. The templates assume the given ranges fit inside the array. The linked range-add code starts with all zeros. Section 14 shows how to start with values already in the array.

## Table of Contents

| Part | Topics |
|---|---|
| A | [Foundations](#1-foundations) |
| B | [Prefix Sum](#2-what-is-prefix-sum) — build running totals and use them to answer range questions |
| B (continued) | [Prefix Sum Patterns](#9-prefix-sum-patterns) — split an array, count matches with a map, work with remainders, XOR, and grids |
| C | [Difference Array](#10-what-is-a-difference-array) — store start and stop marks, then find the final values |
| C (continued) | [Advanced Difference Arrays](#15-advanced-difference-arrays) — update rectangles, scan changes in order, and search for the first answer that works |
| D | [Comparison and Selection](#16-prefix-sum-vs-difference-array) |
| E | [Exam and Interview Preparation](#19-exam-ready-answers) |
| E (continued) | [Practice Roadmap](#21-practice-roadmap) and [Cheat Sheet](#22-final-cheat-sheet) |

---

# Part A — Foundations

## 1. Foundations

### 1.1 What is a prefix, suffix and subarray?

A **prefix** starts at the first element. A **suffix** ends at the last element. A **subarray** is a stretch of elements next to each other, with no gaps. This is what **contiguous** means.

```text
Index:      0   1   2   3   4
Array:     [2,  4,  1,  7,  3]

Prefix:    [2,  4,  1]
Suffix:             [1,  7,  3]
Subarray:       [4,  1,  7]
```

| Concept | Example | Condition |
|---|---|---|
| Prefix | `[2,4,1]` | Starts at index 0 |
| Suffix | `[1,7,3]` | Ends at index n − 1 |
| Subarray | `[4,1,7]` | Consecutive elements |
| Subsequence | `[2,1,3]` | Order is preserved, but elements need not be consecutive |

### 1.2 How to count positions and read ranges

The first position is index `0`. For an array with `n` elements and at least one value, the last position is `n - 1`. In `[L,R]`, `L` is the first index and `R` is the last index. The brackets include both ends, so this is called an **inclusive range**.

```text
Index:     0    1    2    3    4
         +----+----+----+----+----+
Array:   |  2 |  4 |  1 |  7 |  3 |
         +----+----+----+----+----+
                L         R
               [4,  1,  7]

L = 1, R = 3
Number of elements = R - L + 1 = 3
```

A **half-open range** `[L,R)` starts at `L` and stops just before `R`. For example, `[1,4)` and `[1,3]` both contain indices `1`, `2`, and `3`. The first has length `4 - 1 = 3`. In these notes, `[L,R]` means an inclusive range. For an inclusive range, both indices must be inside the array, with `L <= R`.

### 1.3 What is a range query? What is a range update?

| Operation | Example | Purpose |
|---|---|---|
| Range sum query | Find sum from index 1 to 3 | Read values |
| Range update | Add 5 to every element from index 1 to 3 | Change values |
| Point query | Read index 2 | Read one value |
| Point update | Add 5 to index 2 | Change one value |

Use prefix sums when you often **read** the sum of part of a fixed array. Use a difference array when you need to **add** amounts to several ranges and read the final values after all updates.

A loop that visits `n` values once takes `O(n)` time. `O(1)` means the amount of work stays the same as the array grows. **Extra space** means the memory needed on top of the input. When we count a returned array as part of that space, the notes say so.

---

# Part B — Prefix Sum

<a name="prefix-sum"></a>

## 2. What is Prefix Sum?

A prefix sum tells you the total from the first element up to a given point. To get the next total, **add the current value to the total so far**.

### Real-life example

Imagine tracking your daily savings:

| Day | Today's savings | Total savings so far |
|---|---:|---:|
| 1 | 10 | 10 |
| 2 | 20 | 30 |
| 3 | 5 | 35 |
| 4 | 15 | 50 |
| 5 | 10 | 60 |

The last column is the running total. To find what you saved on days 3 through 5, start with `60` at the end of day 5 and take away the `30` saved before day 3. That leaves `30`.

### Array example

```text
Index:      0    1    2    3    4
Array:     [2,   4,   1,   7,   3]
            |    |    |    |    |
Prefix:    [2,   6,   7,  14,  17]

P[0] = 2
P[1] = 2 + 4         = 6
P[2] = 2 + 4 + 1     = 7
P[3] = 2 + 4 + 1 + 7 = 14
P[4] = 14 + 3        = 17
```

The sum from index `0` through index `i` is written as

$$P[i]=\sum_{k=0}^{i} A[k]$$

Each new total uses the one before it. This rule is called a **recurrence**.

$$P[0]=A[0]$$

$$P[i]=P[i-1]+A[i]\quad (i\geq1)$$

In this version, the first total is `A[0]`. When the array has at least one element, the last total is the sum of the whole array.

---

## 3. Why do we need Prefix Sum?

Consider the following array and queries:

```text
A = [2, 4, 1, 7, 3]

Query 1: sum(1, 3) = 4 + 1 + 7     = 12
Query 2: sum(0, 2) = 2 + 4 + 1     = 7
Query 3: sum(2, 4) = 1 + 7 + 3     = 11
```

### 3.1 Brute force

For each question, walk from `L` through `R` and add the values one at a time. This direct method is called **brute force**.

```javascript
function rangeSumBrute(nums, L, R) {
    let sum = 0;
    for (let i = L; i <= R; i++) {
        sum += nums[i];
    }
    return sum;
}

console.log(rangeSumBrute([2, 4, 1, 7, 3], 1, 3)); // 12
```

```cpp
#include <vector>
using namespace std;

long long rangeSumBrute(const vector<int>& nums, int L, int R) {
    long long sum = 0;
    for (int i = L; i <= R; i++) {
        sum += nums[i];
    }
    return sum;
}
```

Each question visits `R - L + 1` values. A question that covers the whole array visits `n` values. If all `q` questions cover the whole array, there are `n × q` visits, or `O(nq)` time.

### 3.2 Save the running totals once

Two questions may ask about some of the same values. Save the running totals once. For each question, subtract the total before the range from the total at the end of the range.

For `n = 100,000` and `q = 100,000`, if every brute-force query covers the whole array:

```text
Brute force: n × q = 10,000,000,000 element visits
Prefix sum:  n + q = 200,000 build iterations/query operations
```

These counts compare the number of steps. They do not measure how long the code takes to run.

| Approach | Setup | Per question | q questions including setup | Extra space |
|---|---|---|---|---|
| Brute force | None | O(n) worst case | O(nq) | O(1) |
| Prefix sum | O(n) | O(1) | O(n + q) | O(n) |

Save the running totals when you expect many questions about the same values. For a single short range, adding its values directly is often simpler.

---

## 4. Constructing a Prefix Sum Array (size n)

### 4.1 Algorithm

1. Create a prefix array of the same size as the input.
2. If the array is empty, return an empty prefix array.
3. Set `prefix[0] = nums[0]`.
4. Start at index `1`. At each index `i`, store the previous total plus `nums[i]`.

### JavaScript

```javascript
function buildPrefix(nums) {
    const n = nums.length;
    const prefix = new Array(n).fill(0);
    if (n === 0) return prefix;

    prefix[0] = nums[0];
    for (let i = 1; i < n; i++) {
        prefix[i] = prefix[i - 1] + nums[i];
    }
    return prefix;
}

console.log(buildPrefix([2, 4, 1, 7, 3])); // [2, 6, 7, 14, 17]
```

### C++

```cpp
#include <vector>
using namespace std;

vector<long long> buildPrefix(const vector<int>& nums) {
    int n = nums.size();
    vector<long long> prefix(n, 0);
    if (n == 0) return prefix;

    prefix[0] = nums[0];
    for (int i = 1; i < n; i++) {
        prefix[i] = prefix[i - 1] + nums[i];
    }
    return prefix;
}
```

### 4.2 Follow the loop by hand

A **dry run** means following each step by hand. Try it with `[2,4,1,7,3]`.

| Step | i | nums[i] | Calculation | Prefix state |
|---|---:|---:|---|---|
| Initial | — | — | Allocate | `[0,0,0,0,0]` |
| First value | 0 | 2 | P[0] = 2 | `[2,0,0,0,0]` |
| 1 | 1 | 4 | 2 + 4 = 6 | `[2,6,0,0,0]` |
| 2 | 2 | 1 | 6 + 1 = 7 | `[2,6,7,0,0]` |
| 3 | 3 | 7 | 7 + 7 = 14 | `[2,6,7,14,0]` |
| 4 | 4 | 3 | 14 + 3 = 17 | `[2,6,7,14,17]` |

### 4.3 Why does this work? (Loop invariant)

After the loop fills `prefix[i]`, that cell holds the sum from `0` through `i`. A rule that stays true after every loop step is called a **loop invariant**.

- **Start.** `prefix[0] = nums[0]`, which is the sum of the first element.
- **Next step.** The previous total already includes everything through `i - 1`. Add `nums[i]` to include index `i`.
- **Finish.** The same rule applies to every cell the loop fills.

The loop visits each value once, so it takes `O(n)` time. The new array stores `n` totals, so it uses `O(n)` space.

---

## 5. Range Sum using Prefix Sum

### 5.1 Why the size-n formula works

Suppose we want the sum from index `L` to index `R`, including both endpoints.

```text
Index:       0     1     2     3     4
Array:      [2,    4,    1,    7,    3]
                   L           R

P[R]:        2  +  4  +  1  +  7        = 14
P[L-1]:      2                           =  2
             --------------------------------
Remaining:        4  +  1  +  7        = 12
```

`P[R]` contains everything from index 0 through R. `P[L-1]` contains everything before L. Subtracting removes the unwanted elements.

$$\boxed{Sum(L,R)=P[R]-P[L-1]\quad(L>0)}$$

When `L = 0`, the range starts at the first element. Use the total through `R` directly.

$$\boxed{Sum(0,R)=P[R]}$$

### JavaScript

```javascript
function rangeSum(prefix, L, R) {
    if (L === 0) return prefix[R];
    return prefix[R] - prefix[L - 1];
}
```

### C++

```cpp
long long rangeSum(const vector<long long>& prefix, int L, int R) {
    if (L == 0) return prefix[R];
    return prefix[R] - prefix[L - 1];
}
```

Use these functions with the size-`n` prefix array from Section 4. Give them indices inside the original array, with `L <= R`.

| Query | Calculation | Result |
|---|---|---:|
| [1,3] | 14 − 2 | 12 |
| [0,2] | 7 | 7 |
| [2,4] | 17 − 6 | 11 |
| [3,3] | 14 − 7 | 7 |
| [0,4] | 17 | 17 |

### 5.2 Why not use P[R] − P[L]?

`P[L]` already includes `nums[L]`. Subtracting it removes an element that belongs to the requested range. In the example `[1,3]`, `14 - 6 = 8` would incorrectly remove the value 4.

### 5.3 Edge cases

- `L = 0`: never access `prefix[-1]`.
- `L = R`: the sum is the original element at that index.
- Empty input: there are no valid non-empty range queries.
- Negative numbers: prefix sums still work because subtraction cancels exactly.

---

## 6. Prefix Sum with an extra zero (size n + 1)

Put an extra `0` before the running totals. It makes the same formula work even when `L = 0`. This version is called a **padded prefix array**.

Instead of `P[i]` representing the sum through index `i`, define `P[i]` as the sum of the **first i elements**.

```text
Array index:       0     1     2     3     4
A:                [2,    4,    1,    7,    3]

Prefix index:  0     1     2     3     4     5
P:            [0,    2,    6,    7,   14,   17]
               ^
           Empty prefix

P[0] = sum of zero elements = 0
P[3] = sum of first 3 elements = 2 + 4 + 1 = 7
P[5] = sum of all 5 elements = 17
```

$$P[0]=0$$

$$P[i+1]=P[i]+A[i]$$

The inclusive range `[L,R]` is:

$$\boxed{Sum(L,R)=P[R+1]-P[L]}$$

For half-open `[L,R)`, it is `P[R] - P[L]`. This also works for an empty half-open range, since `P[L] - P[L] = 0`.

`P[L]` stops just before the first value you want. `P[R + 1]` includes the last value you want. Subtract the first total from the second to keep just the range.

![For the array 2, 4, 1, 7, 3, inclusive indices 1 through 3 sit between P[1] and P[4]. Subtracting 2 from 14 gives 12.](./Images/padded-prefix-range.png)

### When the problem starts counting from 1

Some problems number positions `1` through `n`. An inclusive query `[a,b]` becomes `[a - 1,b - 1]` in a zero-based array. That means the padded-prefix formula becomes `P[b] - P[a - 1]`. For example, positions `2` through `4` in `[2,4,1,7,3]` mean indices `1` through `3`. The answer is `14 - 2 = 12`. Pick one numbering system for your calculation and convert only once.

### JavaScript — reusable template

```javascript
function buildPaddedPrefix(nums) {
    const prefix = new Array(nums.length + 1).fill(0);
    for (let i = 0; i < nums.length; i++) {
        prefix[i + 1] = prefix[i] + nums[i];
    }
    return prefix;
}

function rangeSumPadded(prefix, L, R) {
    return prefix[R + 1] - prefix[L];
}

const prefix = buildPaddedPrefix([2, 4, 1, 7, 3]);
console.log(rangeSumPadded(prefix, 1, 3)); // 12
console.log(rangeSumPadded(prefix, 0, 2)); // 7
```

### C++ — reusable template

```cpp
#include <vector>
using namespace std;

vector<long long> buildPaddedPrefix(const vector<int>& nums) {
    int n = nums.size();
    vector<long long> prefix(n + 1, 0);
    for (int i = 0; i < n; i++) {
        prefix[i + 1] = prefix[i] + nums[i];
    }
    return prefix;
}

long long rangeSumPadded(const vector<long long>& prefix, int L, int R) {
    return prefix[R + 1] - prefix[L];
}
```

### 6.1 Compare the two prefix arrays

| Property | Inclusive prefix (size n) | Padded prefix (size n+1) |
|---|---|---|
| Meaning of P[i] | Sum through i | Sum of first i elements |
| Initial value | P[0] = A[0] | P[0] = 0 |
| Construction | P[i] = P[i−1] + A[i] | P[i+1] = P[i] + A[i] |
| Inclusive query | P[R] − P[L−1], special-case L=0 | P[R+1] − P[L] |
| Total sum | P[n−1] for non-empty input | P[n] |
| Empty input | [] | [0] |

> Choose one way to build the prefix array and use the matching query formula. The extra-zero version has one formula for every valid range.

### 6.2 Practical application: Range Sum Query – Immutable (LC 303)

The constructor builds the prefix array once when you create a `NumArray`. Each call to `sumRange` then uses two totals and one subtraction.

```javascript
class NumArray {
    constructor(nums) {
        this.prefix = buildPaddedPrefix(nums);
    }
    sumRange(left, right) {
        return this.prefix[right + 1] - this.prefix[left];
    }
}
```

```cpp
class NumArray {
    vector<long long> prefix;
public:
    NumArray(vector<int>& nums) : prefix(buildPaddedPrefix(nums)) {}
    int sumRange(int left, int right) {
        return static_cast<int>(prefix[right + 1] - prefix[left]);
    }
};
```

These classes use the extra-zero prefix array from above. The C++ example returns an `int` for this problem. Return `long long` in a version where the sum can be bigger than an `int` can hold.

---

## 7. Running Prefix Sum (Space-Optimized)

If each step only needs the total so far, keep that total in one variable. Add the next value as you move through the array.

```javascript
function printRunningSum(nums) {
    let sum = 0;
    for (let i = 0; i < nums.length; i++) {
        sum += nums[i];
        console.log(sum);
    }
}

printRunningSum([2, 4, 1, 7, 3]); // prints 2, 6, 7, 14, 17
```

```cpp
#include <iostream>
#include <vector>
using namespace std;

void printRunningSum(const vector<int>& nums) {
    long long sum = 0;
    for (int i = 0; i < nums.size(); i++) {
        sum += nums[i];
        cout << sum << ' ';
    }
}
```

```text
sum = 0
  + 2 = 2
  + 4 = 6
  + 1 = 7
  + 7 = 14
  + 3 = 17
```

One pass takes `O(n)` time and uses `O(1)` extra space. A single running total only gives you the sum through the current position. Store the earlier totals in an array if you need to look them up later.

### 7.1 In-place running sum (LC 1480)

If you need every running total and are allowed to change the input, write each total back to its original position. This is called working **in place**.

```javascript
function runningSum(nums) {
    for (let i = 1; i < nums.length; i++) {
        nums[i] += nums[i - 1];
    }
    return nums;
}
```

```cpp
vector<int> runningSum(vector<int>& nums) {
    for (int i = 1; i < nums.size(); i++) {
        nums[i] += nums[i - 1];
    }
    return nums;
}
```

The loop takes `O(n)` time and needs `O(1)` extra space while it runs. The C++ function returns a copy of the result, which uses `O(n)` space. Use a larger number type if totals can exceed the limit of `int`. Keep a copy or use a separate prefix array if you still need the original values.

---

## 8. Suffix Sum and Left–Right Partition

A **suffix sum** is the total from a position to the end of the array. Start at the right and add one value at a time as you move left.

```text
Index:      0    1    2    3    4
Array:     [2,   4,   1,   7,   3]
Prefix:    [2,   6,   7,  14,  17]  --->
Suffix:    [17, 15,  11,  10,   3]  <---
```

$$S[n-1]=A[n-1]$$

$$S[i]=A[i]+S[i+1]$$

Set `S[n] = 0` to represent the empty part after the last value. Then `S[i] = nums[i] + S[i + 1]` works even at the last index.

```javascript
function buildSuffix(nums) {
    const n = nums.length;
    const suffix = new Array(n + 1).fill(0);
    for (let i = n - 1; i >= 0; i--) {
        suffix[i] = nums[i] + suffix[i + 1];
    }
    return suffix;
}
```

```cpp
vector<long long> buildSuffix(const vector<int>& nums) {
    int n = nums.size();
    vector<long long> suffix(n + 1, 0);
    for (int i = n - 1; i >= 0; i--) {
        suffix[i] = nums[i] + suffix[i + 1];
    }
    return suffix;
}
```

When you split the array at index `i`, decide which part contains `nums[i]`.

| Partition definition | Using padded prefix P |
|---|---|
| Left including i | P[i+1] |
| Left excluding i | P[i] |
| Right including i | P[n] − P[i] |
| Right excluding i | P[n] − P[i+1] |

Check where the current value belongs before choosing a formula. A pivot question can leave it out of both parts. An average-difference question puts it in the left part.

### 8.1 Running left and right sums

If you check the splits from left to right, keep just two totals. At each step, move the current value from the right total to the left total.

```text
nums = [2,5,3,9,5,3], original total = 27

Before: []              | [2,5,3,9,5,3]   L=0   R=27
i = 0:  [2]             | [5,3,9,5,3]     L=2   R=25
i = 1:  [2,5]           | [3,9,5,3]       L=7   R=20
i = 2:  [2,5,3]         | [9,5,3]         L=10  R=17
i = 3:  [2,5,3,9]       | [5,3]           L=19  R=8
i = 4:  [2,5,3,9,5]     | [3]             L=24  R=3
i = 5:  [2,5,3,9,5,3]   | []              L=27  R=0
```

```javascript
let leftSum = 0;
let rightSum = nums.reduce((sum, x) => sum + x, 0);
for (let i = 0; i < nums.length; i++) {
    leftSum += nums[i];
    rightSum -= nums[i];
    // Left includes i, right excludes i.
}
```

The original total remains equal to `leftSum + rightSum`. Only the variables change, not the actual array.

## 9. Prefix Sum Patterns

The next examples use the same idea for different questions. Start by asking what you need from earlier positions. It could be a total, how often a total appeared, or the first index where you saw it.

### 9.1 Pattern A — Compare left and right sums (LC 724, LC 1991)

A **pivot index** has the same total on both sides. Add the values before it for the left total and the values after it for the right total.

```text
nums = [1, 7, 3, 6, 5, 6]

[1, 7, 3] | 6 | [5, 6]
 Left = 11   i    Right = 11

Answer = 3
```

The right sum excluding the current element is `total - leftSum - nums[i]`, where `leftSum` excludes the current element.

```javascript
function pivotIndex(nums) {
    const total = nums.reduce((sum, x) => sum + x, 0);
    let leftSum = 0;
    for (let i = 0; i < nums.length; i++) {
        const rightSum = total - leftSum - nums[i];
        if (leftSum === rightSum) return i;
        leftSum += nums[i];
    }
    return -1;
}
```

```cpp
int pivotIndex(const vector<int>& nums) {
    long long total = 0, left = 0;
    for (int x : nums) total += x;
    for (int i = 0; i < nums.size(); i++) {
        long long right = total - left - nums[i];
        if (left == right) return i;
        left += nums[i];
    }
    return -1;
}
```

| i | Current | Left (excluding i) | Right (excluding i) |
|---:|---:|---:|---:|
| 0 | 1 | 0 | 27 |
| 1 | 7 | 1 | 20 |
| 2 | 3 | 8 | 17 |
| 3 | 6 | 11 | 11 |

Time O(n), auxiliary space O(1).

### 9.2 Pattern B — Compare left and right averages (LC 2256)

In Minimum Average Difference, add the current value to the left total before comparing averages. The right total contains the values still to come.

$$LeftAvg=\left\lfloor\frac{LeftSum}{i+1}\right\rfloor$$

$$RightAvg=\begin{cases}\left\lfloor\frac{RightSum}{n-i-1}\right\rfloor&i<n-1\\0&i=n-1\end{cases}$$

$$Difference=|LeftAvg-RightAvg|$$

```javascript
function minimumAverageDifference(nums) {
    let Totalsum = 0;
    const len = nums.length;
    let min = Infinity;
    for (let j = 0; j < len; j++) {
        Totalsum += nums[j];
    }
    let LeftSum = 0;
    let idx = 0;
    for (let i = 0; i < len; i++) {
        Totalsum -= nums[i];
        LeftSum += nums[i];
        const LeftAvg = Math.floor(LeftSum / (i + 1));
        let RightAvg = 0;
        if (len - i - 1 !== 0) {
            RightAvg = Math.floor(Totalsum / (len - i - 1));
        }
        const Difference = Math.abs(LeftAvg - RightAvg);
        if (Difference < min) {
            min = Difference;
            idx = i;
        }
    }
    return idx;
}
```

```cpp
#include <algorithm>
#include <cstdlib>
#include <limits>
#include <vector>
using namespace std;

int minimumAverageDifference(const vector<int>& nums) {
    int n = nums.size(), idx = 0;
    long long left = 0, right = 0;
    long long best = numeric_limits<long long>::max();
    for (int x : nums) right += x;
    for (int i = 0; i < n; i++) {
        left += nums[i];
        right -= nums[i];
        long long leftAvg = left / (i + 1);
        long long rightAvg = 0;
        if (i < n - 1) rightAvg = right / (n - i - 1);
        long long difference = std::llabs(leftAvg - rightAvg);
        if (difference < best) {
            best = difference;
            idx = i;
        }
    }
    return idx;
}
```

The problem gives at least one value, and all values are zero or positive. For these values, integer division in C++ gives the same result as rounding down. With negative numbers, integer division instead drops the fractional part. For example, `-3 / 2` gives `-1`, while rounding down gives `-2`.

| i | Left sum | Right sum | Left count | Right count | Left avg | Right avg | Difference | Best index |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 0 | 2 | 25 | 1 | 5 | 2 | 5 | 3 | 0 |
| 1 | 7 | 20 | 2 | 4 | 3 | 5 | 2 | 1 |
| 2 | 10 | 17 | 3 | 3 | 3 | 5 | 2 | 1 |
| 3 | 19 | 8 | 4 | 2 | 4 | 4 | 0 | 3 |
| 4 | 24 | 3 | 5 | 1 | 4 | 3 | 1 | 3 |
| 5 | 27 | 0 | 6 | 0 | 4 | 0 | 4 | 3 |

Output: `3`. Time O(n), space O(1).

[Local problem statement](./Prefix%20Sum/leetcode/Running%20Prefix%20Sum/2256.%20Minimum%20Average%20Difference/README.md) · [Solution walkthrough](./Prefix%20Sum/leetcode/Running%20Prefix%20Sum/2256.%20Minimum%20Average%20Difference/docs/Approc1.md)

Check the last index too. Its right part is empty, so use an average of `0` to avoid dividing by zero. For `[0,1]`, the last index is the answer. Update the answer only when the new difference is smaller. That keeps the first index if two differences tie.

### 9.3 Pattern C — Count subarrays with sum K (Prefix Sum + Hash Map)

Representative problem: LC 560, Subarray Sum Equals K.

Count groups of neighboring values that add up to `k`. The values can be positive, negative, or zero.

A subarray from `L` through `R` has sum `P[R + 1] - P[L]`. We want that difference to equal `k`.

$$P[R+1]-P[L]=k$$

Rearrange:

$$\boxed{P[L]=P[R+1]-k}$$

At each index, find the total so far. An earlier total of `runningSum - k` gives a match, because subtracting it leaves exactly `k`. Use a **hash map**, a lookup table that stores a count for each total. If the earlier total appeared three times, you just found three subarrays ending here.

```text
nums = [1, 2, 1, 2], k = 3
P    = [0, 1, 3, 4, 6]

At R = 1: current prefix = 3
Need = 3 - 3 = 0
Previous prefix 0 exists at P[0]
Subarray: nums[0..1] = [1, 2]

At R = 2: current prefix = 4
Need = 4 - 3 = 1
Previous prefix 1 exists at P[1]
Subarray: nums[1..2] = [2, 1]
```

### Why initialize the map with `{0:1}`?

Before the first element, the running total is `0`. Store that total once. For `[3]` with `k = 3`, the first running total is `3`, so the earlier `0` lets us count the subarray `[3]`.

### Why look up before inserting the current prefix?

Look for matches using totals from earlier positions. If `k = 0` and you store the current total first, it can match itself and count an empty subarray by mistake.

### JavaScript

```javascript
function subarraySum(nums, k) {
    const freq = new Map([[0, 1]]);
    let sum = 0, count = 0;
    for (const x of nums) {
        sum += x;
        count += freq.get(sum - k) ?? 0;
        freq.set(sum, (freq.get(sum) ?? 0) + 1);
    }
    return count;
}

console.log(subarraySum([1, 2, 1, 2], 3)); // 3
```

### C++

```cpp
#include <unordered_map>
#include <vector>
using namespace std;

long long subarraySum(const vector<int>& nums, long long k) {
    unordered_map<long long, long long> freq;
    freq[0] = 1;
    long long sum = 0, count = 0;
    for (int x : nums) {
        sum += x;
        auto it = freq.find(sum - k);
        if (it != freq.end()) count += it->second;
        freq[sum]++;
    }
    return count;
}
```

### Detailed dry run

| i | nums[i] | Running sum | Required prefix | Matches in map | Total count | Map after insertion |
|---:|---:|---:|---:|---:|---:|---|
| — | — | 0 | — | — | 0 | `{0:1}` |
| 0 | 1 | 1 | −2 | 0 | 0 | `{0:1,1:1}` |
| 1 | 2 | 3 | 0 | 1 | 1 | `{0:1,1:1,3:1}` |
| 2 | 1 | 4 | 1 | 1 | 2 | `{0:1,1:1,3:1,4:1}` |
| 3 | 2 | 6 | 3 | 1 | 3 | `{0:1,1:1,3:1,4:1,6:1}` |

One pass takes expected `O(n)` time and uses up to `O(n)` extra space for the map. Map lookups can slow down when many keys are sent to the same place in the table. A direct solution that starts at every index and extends a running sum takes `O(n²)` time and `O(1)` extra space. Adding up every subarray from scratch takes `O(n³)` time.

### Negative numbers and repeated prefixes

```text
nums = [1, -1, 0], k = 0
prefix = [0, 1, 0, 0]

Valid subarrays: [1,-1], [0], [1,-1,0]
Answer = 3
```

Use the map when the array can contain negative values. A window can get smaller in sum when you add a negative number. That breaks the usual rule of growing the window to increase its sum.

### 9.4 Pattern D — Longest subarray with a given sum

For the count problem, store how many times each total appeared. For the longest subarray, store the **first index** where each total appeared. Use index `-1` for the empty prefix just before index `0`.

```javascript
function longestSubarrayWithSum(nums, k) {
    const first = new Map([[0, -1]]);
    let sum = 0, best = 0;
    for (let i = 0; i < nums.length; i++) {
        sum += nums[i];
        if (first.has(sum - k)) {
            best = Math.max(best, i - first.get(sum - k));
        }
        if (!first.has(sum)) first.set(sum, i);
    }
    return best;
}

console.log(longestSubarrayWithSum([1, -1, 5, -2, 3], 3)); // 4
```

The longest matching subarray is `[1,-1,5,-2]`. Do not overwrite an earlier index with a later one because that would shorten future subarrays.

For LC 525 (Contiguous Array), treat each `0` as `-1` and each `1` as `+1`. Groups with equal numbers of zeros and ones now add up to zero. Find the longest group that adds up to zero in expected `O(n)` time and `O(n)` extra space.

#### Same input, different map

Try `nums = [1,-1,1]` and `k = 1`. The padded prefix totals are `[0,1,0,1]`. At the last value, the running total is `1` and the earlier total you need is `0`. You have seen `0` twice, at boundaries `0` and `2`.

| Question | What to save | Answer for this input |
|---|---|---|
| How many subarrays add up to `1`? | How often each earlier sum appeared | `3`. One match ends at index `0` and two end at index `2`. |
| How long is the longest subarray that adds up to `1`? | The earliest place each sum appeared | `3`. Start at boundary `0` and end at boundary `3`. |
| Is there at least one match? | Whether the sum appeared at all | Yes. A set of earlier sums is enough. |

The longest-subarray code above stores the last index included in each earlier prefix, so the empty prefix starts at `-1` in its map. In a map of padded boundaries, the same empty prefix is stored at boundary `0`. Both ways measure the same length when you use their matching formulas.

### 9.5 Pattern E — Prefix Sum + Modulo

Representative problem: LC 974, Subarray Sums Divisible by K.

**Modulo** gives the remainder after division. If two totals leave the same remainder when you divide them by a positive `k`, their difference divides evenly by `k`. For example, `7` and `17` both leave a remainder of `2` when divided by `5`. Their difference is `10`.

$$P[b]\equiv P[a]\pmod{k}\Rightarrow (P[b]-P[a])\bmod k=0$$

```javascript
function subarraysDivByK(nums, k) {
    const freq = new Map([[0, 1]]);
    let sum = 0, count = 0;
    for (const x of nums) {
        sum += x;
        const rem = ((sum % k) + k) % k;
        count += freq.get(rem) ?? 0;
        freq.set(rem, (freq.get(rem) ?? 0) + 1);
    }
    return count;
}

console.log(subarraysDivByK([4, 5, 0, -2, -3, 1], 5)); // 7
```

For this example, the remainders are `[0,4,4,4,2,4,0]`. The four occurrences of `4` make six matching pairs. The two occurrences of `0` make one more, for a total of seven. In JavaScript and C++, `%` can give a negative value. The formula in the code keeps every remainder between `0` and `k - 1`, so values such as `-1` and `4` match when `k = 5`. The code assumes `k > 0`.

Expected O(n) time, O(min(n+1,k)) auxiliary space for the map.

### 9.6 Pattern F — Prefix Frequency / Counting

To count how many values match a rule, write `1` for each match and `0` for everything else. The sum of those marks gives the count.

```text
nums:       [2, 5, 3, 8, 6]
Is even:    [1, 0, 0, 1, 1]
Prefix:  [0, 1, 1, 1, 2, 3]   (padded)

Count even numbers in [1,4] = P[5] - P[1] = 3 - 1 = 2
```

In JavaScript, `nums.map(x => x % 2 === 0 ? 1 : 0)` makes the list of marks for even numbers. The same idea works for counts of a letter or any fixed group. With `c` groups, build one prefix array per group. Building and storing them takes `O(nc)`, and a question about one group takes `O(1)`.

### 9.7 Pattern G — Prefix XOR

**XOR** is a bit operation. Two equal values cancel when you XOR them, since `x ^ x = 0`. Also, XOR with zero leaves a value alone. These two rules let us remove the prefix before a range and keep the XOR inside it.

```text
nums = [1, 3, 4, 8]
P    = [0, 1, 2, 6, 14]

XOR over [1, 2] = P[3] ^ P[1] = 6 ^ 1 = 7
Check: 3 ^ 4 = 7
```

```javascript
function xorQueries(arr, queries) {
    const prefix = new Array(arr.length + 1).fill(0);
    for (let i = 0; i < arr.length; i++) {
        prefix[i + 1] = prefix[i] ^ arr[i];
    }
    return queries.map(([L, R]) => prefix[R + 1] ^ prefix[L]);
}
```

This is the main idea in LC 1310. JavaScript applies number-based XOR to signed 32-bit integers. For larger integer values, use `BigInt` throughout. The method depends on being able to cancel an earlier prefix. A minimum or maximum has no such cancellation rule.

#### Count subarrays with XOR equal to a target

Use the same counting idea as in Section 9.3. If the running XOR is `x`, an earlier XOR of `x ^ k` gives a range with XOR `k`. Start with the empty XOR `0` counted once. Look up matches before storing the current XOR.

For `[4,2,4]` and `k = 6`, the padded XOR totals are `[0,4,6,2]`. At total `6`, look for `6 ^ 6 = 0`. At total `2`, look for `2 ^ 6 = 4`. Each lookup contributes one match. The two ranges are `[4,2]` and `[2,4]`.

### 9.8 Pattern H — 2D Prefix Sum (Matrix)

A **matrix** is a grid of rows and columns. Build a table of running totals for rectangles that start at the top-left corner. That takes `O(rows × cols)` time and lets you find the sum of any rectangle in `O(1)` time.

Use a padded matrix `P` of size `(rows+1) × (cols+1)`. `P[r][c]` stores the sum of the first r rows and c columns (original rows 0 through r−1, columns 0 through c−1).

```text
Original matrix A          Padded prefix matrix P

      0  1  2                     0  1  2  3
  0 [ 1  2  3 ]               0 [ 0  0  0  0 ]
  1 [ 4  5  6 ]               1 [ 0  1  3  6 ]
  2 [ 7  8  9 ]               2 [ 0  5 12 21 ]
                               3 [ 0 12 27 45 ]
```

### Build the table without counting any cell twice

To fill `P[r+1][c+1]`, add the rectangle above, the rectangle to the left, and the current cell. The two rectangles share some cells. Subtract that shared part once. This add-and-subtract method is called **inclusion–exclusion**.

$$\boxed{P[r+1][c+1]=A[r][c]+P[r][c+1]+P[r+1][c]-P[r][c]}$$

```text
Top rectangle + Left rectangle − Top-left overlap + Current cell
```

At original cell (1,1): `5 + P[1][2] + P[2][1] - P[1][1] = 5 + 3 + 5 - 1 = 12`.

### Find the sum of a rectangle

The top-left cell is `(r1,c1)` and the bottom-right cell is `(r2,c2)`. Include both cells. Remove the strip above and the strip to the left. Add back the corner those strips share, because it was subtracted twice.

$$\boxed{Sum=P[r_2+1][c_2+1]-P[r_1][c_2+1]-P[r_2+1][c_1]+P[r_1][c_1]}$$

```text
A = [ 1   2   3 ]
    [ 4  [5   6]]  <-- query rows 1..2, columns 1..2
    [ 7  [8   9]]

Full bottom-right prefix = 45
Remove top strip         =  6
Remove left strip        = 12
Add overlap back         =  1
Result = 45 - 6 - 12 + 1 = 28
```

### JavaScript

```javascript
function buildPrefix2D(matrix) {
    const rows = matrix.length;
    const cols = rows === 0 ? 0 : matrix[0].length;
    const P = Array.from({length: rows + 1},
        () => new Array(cols + 1).fill(0));
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            P[r + 1][c + 1] = matrix[r][c] + P[r][c + 1]
                + P[r + 1][c] - P[r][c];
        }
    }
    return P;
}

function sumRegion(P, r1, c1, r2, c2) {
    return P[r2 + 1][c2 + 1] - P[r1][c2 + 1]
        - P[r2 + 1][c1] + P[r1][c1];
}

console.log(sumRegion(buildPrefix2D([[1,2,3],[4,5,6],[7,8,9]]),
    1, 1, 2, 2)); // 28
```

### C++

```cpp
vector<vector<long long>> buildPrefix2D(const vector<vector<int>>& a) {
    int rows = a.size(), cols = rows ? a[0].size() : 0;
    vector<vector<long long>> P(rows + 1, vector<long long>(cols + 1));
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            P[r+1][c+1] = a[r][c] + P[r][c+1] + P[r+1][c] - P[r][c];
        }
    }
    return P;
}

long long sumRegion(const vector<vector<long long>>& P,
                    int r1, int c1, int r2, int c2) {
    return P[r2+1][c2+1] - P[r1][c2+1] - P[r2+1][c1] + P[r1][c1];
}
```

Each input row must have the same length. Use row and column numbers inside the grid. For a grid with at least one row and column, building the table takes `O(rows × cols)` time and space. A rectangle sum takes `O(1)` time. In JavaScript, create a new array for each row. With `Array(rows).fill(Array(cols).fill(0))`, all rows would share the same array, so changing one row would change the others.

---

### 9.9 Pattern I — Maximum subarray sum

For a non-empty subarray that ends just before boundary `r`, the sum is `P[r] - P[l]` where `l < r`. The best start for that end is the earlier boundary with the smallest prefix total. Keep that smallest total as you scan.

For `[3,-5,4,-1,2]`, the padded totals are `[0,3,-2,2,1,3]`. At the final boundary, the smallest earlier total is `-2`, so the best sum ending there is `3 - (-2) = 5`. It comes from `[4,-1,2]`, and it is the best sum in the whole array.

```text
running = 0
smallestEarlier = 0
best = -infinity
for each value:
    running += value
    best = max(best, running - smallestEarlier)
    smallestEarlier = min(smallestEarlier, running)
return best
```

Compare with the smallest **earlier** total before adding the current total to your choices. That keeps the selected subarray non-empty. With `[-4,-2,-7]`, the answer is `-2`. Starting `best` at zero would give a wrong answer on that input.

The scan takes `O(n)` time and `O(1)` extra space. If the length has a limit, use the next pattern to keep track of which starts are still allowed.

### 9.10 Pattern J — Keep the useful prefix totals in a deque

A **deque** is a queue that lets you add or remove items at either end. Use it to keep a list of useful start boundaries in order.

- **Best sum with a length limit.** If the end boundary is `r` and the length must be between `a` and `b`, the start can be anywhere from `r - b` through `r - a`. At each end, remove starts from the front that are now too far back. Add the newly allowed start at the back, dropping larger or equal prefix totals from the back first. A newer start with a smaller or equal total gives at least as large a sum and stays allowed longer. The front now gives the smallest allowed prefix total. Skip ends before any valid start is available.
- **Shortest subarray with sum at least `k`.** At each end, check the front. If the sum from that start reaches `k`, record the length and remove the start, since a later end would only make that same subarray longer. Keep checking the front while it works. Before saving the current boundary as a future start, remove earlier starts from the back whose prefix totals are at least as large as the current one. The newer start will give a sum at least as large and a shorter length for any future end.

For `[2,-1,3]` and `k = 3`, the padded totals are `[0,2,1,4]`. At the last boundary, using the smallest total `0` gives a length of `3`. Starting at boundary `2` instead gives `4 - 1 = 3` with length `1`. This is why the shortest-subarray problem needs more than a single smallest total.

In both methods, each boundary can enter the deque once and leave it once. The scan takes `O(n)` time and uses up to `O(n)` extra space.

---

# Part C — Difference Array

<a name="difference-array"></a>

## 10. What is a Difference Array?

A **difference array** tells you how much each value changed from the one just before it. Keep the first value as it is. For each later value, subtract the previous value.

```text
Index:      0   1   2   3   4
Original:  [2,  4,  1,  7,  3]
Difference:[2,  2, -3,  6, -4]

D[0] = 2
D[1] = 4 - 2 =  2
D[2] = 1 - 4 = -3
D[3] = 7 - 1 =  6
D[4] = 3 - 7 = -4
```

$$D[0]=A[0]$$

$$\boxed{D[i]=A[i]-A[i-1]\quad(i\geq1)}$$

Keep the sign. A positive difference means the value went up, zero means it stayed the same, and a negative difference means it went down. For example, moving from `4` to `1` gives `1 - 4 = -3`.

### Example with subscriptions

Imagine a shop where the daily number of active subscriptions changes:

```text
Day:                1   2   3   4   5
Change today:      +3  +0  +2  -1  +0
Active total:       3   3   5   4   4
```

The change column tells you what was added or removed that day. Adding those changes as you go tells you how many subscriptions are active. A range update works the same way. Write down when its effect begins and when it ends.

## 11. Why do we need Difference Array?

Each update `[L,R,value]` means **add `value` at every index from `L` through `R`**. A negative value subtracts from every index in that range.

```text
Initial = [0, 0, 0, 0, 0]
Updates = [[1,3,2], [2,4,3], [0,2,-1]]

After +2 on [1,3]: [0, 2, 2, 2, 0]
After +3 on [2,4]: [0, 2, 5, 5, 3]
After -1 on [0,2]: [-1,1, 4, 5, 3]
```

### 11.1 Brute force

```javascript
function applyUpdatesBrute(nums, updates) {
    const result = nums.slice();
    for (const [L, R, value] of updates) {
        for (let i = L; i <= R; i++) {
            result[i] += value;
        }
    }
    return result;
}

console.log(applyUpdatesBrute([0,0,0,0,0],
    [[1,3,2],[2,4,3],[0,2,-1]])); // [-1,1,4,5,3]
```

```cpp
vector<long long> applyUpdatesBrute(const vector<int>& nums,
                                   const vector<vector<int>>& updates) {
    vector<long long> result(nums.begin(), nums.end());
    for (const auto& u : updates) {
        int L = u[0], R = u[1], value = u[2];
        for (int i = L; i <= R; i++) result[i] += value;
    }
    return result;
}
```

The direct method copies the `n` input values and then walks every range. With `m` updates that each cover the whole array, this costs `O(n + nm)` time. It needs `O(1)` extra working space apart from the returned copy, which takes `O(n)` space.

With a difference array, write two marks per update. After you record every update, make one pass to find the final values.

## 12. Build a difference array and get the values back

### 12.1 Build the difference array

```javascript
function buildDifference(nums) {
    const n = nums.length;
    const diff = new Array(n).fill(0);
    if (n === 0) return diff;
    diff[0] = nums[0];
    for (let i = 1; i < n; i++) {
        diff[i] = nums[i] - nums[i - 1];
    }
    return diff;
}
```

```cpp
vector<long long> buildDifference(const vector<int>& nums) {
    int n = nums.size();
    vector<long long> diff(n, 0);
    if (n == 0) return diff;
    diff[0] = nums[0];
    for (int i = 1; i < n; i++) {
        diff[i] = static_cast<long long>(nums[i]) - nums[i - 1];
    }
    return diff;
}
```

### 12.2 Get the original values back

Keep a running total of the differences. Each new total is the original value at that index. Getting the values back this way is called **reconstruction**.

$$\boxed{A[i]=\sum_{k=0}^{i} D[k]}$$

```text
Difference = [2, 2, -3, 6, -4]

Running = 0
Running = 0 + 2  = 2
Running = 2 + 2  = 4
Running = 4 - 3  = 1
Running = 1 + 6  = 7
Running = 7 - 4  = 3

Original = [2, 4, 1, 7, 3]
```

```javascript
function reconstruct(diff) {
    const result = new Array(diff.length);
    let running = 0;
    for (let i = 0; i < diff.length; i++) {
        running += diff[i];
        result[i] = running;
    }
    return result;
}

console.log(reconstruct(buildDifference([2,4,1,7,3]))); // [2,4,1,7,3]
```

```cpp
vector<long long> reconstruct(const vector<long long>& diff) {
    vector<long long> result(diff.size());
    long long running = 0;
    for (int i = 0; i < diff.size(); i++) {
        running += diff[i];
        result[i] = running;
    }
    return result;
}
```

### 12.3 Why does adding the differences work?

Each middle value is added once and subtracted once. Those pairs cancel, leaving the value at the index you want.

$$A[0]+(A[1]-A[0])+(A[2]-A[1])+\cdots+(A[i]-A[i-1])=A[i]$$

A sum in which the middle terms cancel this way is called a **telescoping sum**.

```text
Original array -- Difference --> Changes
Original array <-- Prefix sum -- Changes

[2,4,1,7,3] --> [2,2,-3,6,-4]
[2,4,1,7,3] <-- [2,2,-3,6,-4]
```

Building the differences or getting the values back takes one pass, or `O(n)` time. A new output array takes `O(n)` space. If you can replace each difference with the running total, getting the values back takes `O(1)` extra working space.

## 13. Record an inclusive range add in O(1)

Add `value` to the marker at `L`. Subtract it at `R + 1`, the first index after the range. Add an extra cell at the end if you want to write a stop mark even when the range reaches the last element. That extra cell is called a **sentinel**.

| Difference array length | Start marker | Stop marker |
|---|---|---|
| `n + 1` with a sentinel | `D[L] += value` | Always write `D[R + 1] -= value` |
| `n` | `D[L] += value` | Write `D[R + 1] -= value` when `R + 1 < n` |

Return one final value for each of the `n` input positions. For a half-open update `[L,R)`, index `R` is already outside the range, so put the stop mark there.

### 13.1 Visual explanation — one update

![Adding 5 to inclusive indices 1 through 3 writes +5 at index 1 and -5 at index 4. The running changes are 0, 5, 5, 5, 0, 0.](./Images/difference-array-boundaries.png)

```text
Initial array: [0, 0, 0, 0, 0, 0]
Operation: add 5 to indices [1,3]

Index:          0   1   2   3   4   5
                |   L       R   R+1
Difference:    [0, +5,  0,  0, -5,  0]
                     START       STOP

Prefix sum:    [0,  5,  5,  5,  0,  0]
                    <------->
                     updated range
```

### 13.2 Why subtract at R+1 and not R?

The range still includes index `R`. If you subtract at `R`, the running change drops too soon and that last index misses the update. Put the stop mark at the next index.

```text
Wrong:   D[1] += 5; D[3] -= 5
D:       [0,5,0,-5,0,0]
Result:  [0,5,5, 0,0,0]  // index 3 is missing

Correct: D[1] += 5; D[4] -= 5
D:       [0,5,0,0,-5,0]
Result:  [0,5,5,5, 0,0]
```

### 13.3 Why do the differences inside the range stay the same?

For two neighboring values that both receive `v`, their difference remains unchanged:

$$(A[i]+v)-(A[i-1]+v)=A[i]-A[i-1]$$

Look at the two places where only one of the neighboring values gets the update.

- At `L`, the current value gets `v` and the previous value stays as it was. Add `v` to `D[L]`.
- At `R + 1`, the previous value got `v` and the current value stays as it was. Subtract `v` from `D[R + 1]`.
- At every other position, the two values get the same change, so their difference stays the same.

### 13.4 Boundary case: R = n−1

If the update reaches the final element, `R+1 = n`, which is outside a size-n difference array.

```javascript
// Size n difference array
D[L] += value;
if (R + 1 < n) {
    D[R + 1] -= value;
}
```

With an array of length `n`, skip the stop mark in this case. The update should continue through the last element anyway.

With an array of length `n + 1`, the extra cell is at index `n`. This lets you always write both marks and use the same loop for every valid update.

```javascript
const D = new Array(n + 1).fill(0);
D[L] += value;
D[R + 1] -= value;
```

Use the extra cell only to hold a stop mark. In the next section, the result still contains the original `n` positions.

## 14. Apply all updates and find the final array

### 14.1 Algorithm for an existing array

Start with `n + 1` zeros. Record only the new updates in this array. Then scan from left to right, keeping a running total of those changes. At each position, add that total to the original value. This version leaves the input alone. Section 14.5 shows how to start from the differences of the original values instead.

### JavaScript

```javascript
function applyRangeUpdates(nums, updates) {
    const n = nums.length;
    const diff = new Array(n + 1).fill(0);

    // Mark only the boundaries of every update.
    for (const [L, R, value] of updates) {
        diff[L] += value;
        diff[R + 1] -= value;
    }

    // Convert the changes to actual values.
    const result = new Array(n);
    let running = 0;
    for (let i = 0; i < n; i++) {
        running += diff[i];
        result[i] = nums[i] + running;
    }
    return result;
}

const updates = [[1,3,2],[2,4,3],[0,2,-1]];
console.log(applyRangeUpdates([0,0,0,0,0], updates)); // [-1,1,4,5,3]
console.log(applyRangeUpdates([2,4,1,7,3], updates)); // [1,5,5,12,6]
```

### C++

```cpp
#include <vector>
using namespace std;

vector<long long> applyRangeUpdates(const vector<int>& nums,
                                   const vector<vector<int>>& updates) {
    int n = nums.size();
    vector<long long> diff(n + 1, 0);
    for (const auto& u : updates) {
        int L = u[0], R = u[1];
        long long value = u[2];
        diff[L] += value;
        diff[R + 1] -= value;
    }
    vector<long long> result(n);
    long long running = 0;
    for (int i = 0; i < n; i++) {
        running += diff[i];
        result[i] = nums[i] + running;
    }
    return result;
}
```

The code expects valid ranges that include both ends. For LC 370 (Range Addition), start with `n` zeros. For LC 1109 (Corporate Flight Bookings), subtract `1` from both flight numbers before using them as array indices.

### 14.2 Follow updates that share positions

```text
nums = [0,0,0,0,0], n = 5
updates = [[1,3,2], [2,4,3], [0,2,-1]]

Index:      0  1  2  3  4  5
D:         [0, 0, 0, 0, 0, 0]
                            ^
                          sentinel
```

**Update 1: [1,3,+2]**

```text
D[1] += 2  -> 2
D[4] -= 2  -> -2
D = [0, 2, 0, 0, -2, 0]
```

**Update 2: [2,4,+3]**

```text
D[2] += 3  -> 3
D[5] -= 3  -> -3 (sentinel)
D = [0, 2, 3, 0, -2, -3]
```

**Update 3: [0,2,-1]**

```text
D[0] += (-1) -> -1
D[3] -= (-1) ->  1
D = [-1, 2, 3, 1, -2, -3]
```

To stop a negative update, add the same amount back. For example, subtracting `-1` at the stop index adds `1`. Use `+=` and `-=` so each new mark adds to any marks already at that index.

| State | D[0] | D[1] | D[2] | D[3] | D[4] | D[5] (sentinel) |
|---|---:|---:|---:|---:|---:|---:|
| Initial | 0 | 0 | 0 | 0 | 0 | 0 |
| After U1 | 0 | 2 | 0 | 0 | −2 | 0 |
| After U2 | 0 | 2 | 3 | 0 | −2 | −3 |
| After U3 | −1 | 2 | 3 | 1 | −2 | −3 |

**Find each final value**

| i | diff[i] | Previous running | New running | Original value | Result[i] |
|---:|---:|---:|---:|---:|---:|
| 0 | −1 | 0 | −1 | 0 | −1 |
| 1 | 2 | −1 | 1 | 0 | 1 |
| 2 | 3 | 1 | 4 | 0 | 4 |
| 3 | 1 | 4 | 5 | 0 | 5 |
| 4 | −2 | 5 | 3 | 0 | 3 |

The first `n` entries give the answer `[-1,1,4,5,3]`.

If you start with `[2,4,1,7,3]`, add the same running change at each position. The final array becomes `[1,5,5,12,6]`.

### 14.3 Why the updates land in the right places

Consider a single update `[L,R,v]`. The prefix sum of its boundary markers at position i is:

- 0 when i < L: neither marker has been reached.
- v when L <= i <= R: only the start marker has been reached.
- 0 when i > R: the start and stop markers cancel.

One pair of marks adds exactly the right amount to one range. With several updates, their marks add together. The running total at each position is therefore the sum of all the updates that cover it. Add that total to the original value to get the result.

### 14.4 Complexity

| Operation | Cost |
|---|---|
| Initialize diff | O(n) |
| One range addition | O(1) |
| m range additions | O(m) |
| Reconstruct final array | O(n) |
| Total | O(n + m) |
| Auxiliary space | O(n) |

Recording two marks takes `O(1)` time per update. Finding all final values takes a separate `O(n)` pass after the updates.

### 14.5 Alternative: update the original difference array directly

Use the `buildDifference` and `reconstruct` functions from Section 12:

```javascript
function applyUpdatesUsingOriginalDiff(nums, updates) {
    const diff = buildDifference(nums);
    for (const [L, R, value] of updates) {
        diff[L] += value;
        if (R + 1 < nums.length) diff[R + 1] -= value;
    }
    return reconstruct(diff);
}
```

This version starts with the differences of the original values. The running total already gives the complete result, so return it directly.

### 14.6 Edge cases for difference arrays

| Initial array | Updates `[L,R,v]` | Expected output | Why important |
|---|---|---|---|
| [] | [] | [] | Empty input |
| [4] | [[0,0,3]] | [7] | Single element |
| [1,2,3] | [[0,2,5]] | [6,7,8] | Entire array |
| [0,0,0] | [[2,2,5]] | [0,0,5] | Last index only |
| [1,2,3] | [[0,0,-2]] | [-1,2,3] | First index; negative update |
| [0,0,0] | [[0,1,2],[0,1,3]] | [5,5,0] | Shared boundaries |
| [4,5] | [[0,1,3],[0,1,-3]] | [4,5] | Canceling updates |
| [4,5] | [] | [4,5] | No updates |
| [0,0,0] | [[0,1,2],[1,2,3]] | [2,5,3] | Overlapping updates |

An empty array has no positions to update. The examples assume the inputs follow the problem rules. If other code can pass in a range, check that both endpoints are inside the array and that the left endpoint comes first or equals the right endpoint.

---

## 15. Advanced Difference Arrays

### 15.1 Pattern A — Capacity and overlap (LC 1094: Car Pooling)

A trip `[passengers, start, end]` adds passengers at the pickup location and removes them at the drop-off location. Passengers are no longer in the car at `end`, so the trip uses a **half-open interval** `[start,end)`.

```text
trips = [[2,1,5], [3,3,7]], capacity = 4

Location:  0   1   2   3   4   5   6   7
Changes:   0  +2   0  +3   0  -2   0  -3
Onboard:   0   2   2   5   5   3   3   0
                       ^
                  Capacity exceeded
```

```javascript
function carPooling(trips, capacity) {
    // Use this dense array when location coordinates are bounded.
    let maxLocation = 0;
    for (const [p, start, end] of trips) {
        maxLocation = Math.max(maxLocation, end);
    }
    const diff = new Array(maxLocation + 1).fill(0);
    for (const [p, start, end] of trips) {
        diff[start] += p;
        diff[end] -= p;
    }
    let onboard = 0;
    for (const change of diff) {
        onboard += change;
        if (onboard > capacity) return false;
    }
    return true;
}

console.log(carPooling([[2,1,5],[3,3,7]], 4)); // false
```

With `m` trips and largest stop number `U`, the code takes `O(m + U + 1)` time and `O(U + 1)` space. Passengers get out at `end`, so the count drops at that stop.

### 15.2 Pattern B — Sparse Difference Array / Sweep Line

Suppose bookings change only at a few times, but the times can be very large numbers. Use a map to store just the times with a change. Then visit those times from earliest to latest. This is a **sparse difference array** because it stores only changes. The ordered pass is called a **sweep line**.

```javascript
function maxOverlap(intervals) {
    const events = new Map();
    for (const [start, end] of intervals) {
        // Half-open intervals [start,end), start < end.
        events.set(start, (events.get(start) ?? 0) + 1);
        events.set(end, (events.get(end) ?? 0) - 1);
    }
    const positions = [...events.keys()].sort((a, b) => a - b);
    let active = 0, best = 0;
    for (const pos of positions) {
        active += events.get(pos);
        best = Math.max(best, active);
    }
    return best;
}

console.log(maxOverlap([[1,5],[3,7],[5,8]])); // 2
```

For `m` intervals, store at most `2m` times. Sorting the times gives expected `O(m log m)` time and `O(m)` space in this approach. In C++, use a sorted `map` or sort a vector of changes. If several events occur at the same time, add their changes together first. For half-open intervals, that drops bookings that end at that time and adds bookings that start there.

The same idea works for meeting rooms, bookings, and population counts. If the range includes its final whole-number position, the stop mark goes at `end + 1` when that value fits the number type. For real-valued times with both ends included, process starts before ends at the same time when counting overlap. An interval that ends at that time still counts there.

### 15.3 Pattern C — 2D Difference Array (Rectangle Updates)

Suppose you need to add values to several rectangles in a grid. Visiting every cell for every update repeats work when the rectangles are large or share cells.

Give the difference grid `D` one extra row and one extra column so the stop marks always fit. For the rectangle from `(r1,c1)` through `(r2,c2)`, write these four marks to add `v`.

```text
D[r1][c1]         += v    // start
D[r1][c2 + 1]     -= v    // stop horizontally
D[r2 + 1][c1]     -= v    // stop vertically
D[r2 + 1][c2 + 1] += v    // restore double cancellation
```

### Why four corners?

```text
       c1       c2     c2+1
        |        |       |
r1      +v--------------- -v
        |  updated area  |
        |                |
r2      |----------------|
r2+1    -v--------------- +v
```

The first mark adds `v` at its own cell and to all cells below and to its right. The two minus marks stop the change past the right and bottom edges. A cell past both edges would get `v - v - v = -v`. Put a final plus mark there so those cells end up with a change of zero.

### Worked example

![The padded difference matrix has +5 at (0,1), -5 at (0,3), -5 at (2,1), and +5 at (2,3). Accumulating it changes only rows 0 and 1, columns 1 and 2 of the original matrix.](./Images/difference-array-rectangle.png)

```text
Initial matrix (3 × 4):
[0,0,0,0]
[0,0,0,0]
[0,0,0,0]

Add 5 to rows [0,1], columns [1,2].

Difference matrix with sentinels (4 × 5):
[0, 5,0,-5,0]
[0, 0,0, 0,0]
[0,-5,0, 5,0]
[0, 0,0, 0,0]

After 2D prefix sum (first 3 × 4 cells):
[0,5,5,0]
[0,5,5,0]
[0,0,0,0]
```

### JavaScript

```javascript
function rectangleUpdates(matrix, updates) {
    const rows = matrix.length;
    const cols = rows === 0 ? 0 : matrix[0].length;
    const D = Array.from({length: rows + 1},
        () => new Array(cols + 1).fill(0));

    for (const [r1, c1, r2, c2, v] of updates) {
        D[r1][c1] += v;
        D[r1][c2 + 1] -= v;
        D[r2 + 1][c1] -= v;
        D[r2 + 1][c2 + 1] += v;
    }

    const result = Array.from({length: rows},
        () => new Array(cols).fill(0));
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            const top = r > 0 ? D[r - 1][c] : 0;
            const left = c > 0 ? D[r][c - 1] : 0;
            const overlap = r > 0 && c > 0 ? D[r - 1][c - 1] : 0;
            D[r][c] += top + left - overlap;
            result[r][c] = matrix[r][c] + D[r][c];
        }
    }
    return result;
}

console.log(rectangleUpdates([[0,0,0,0],[0,0,0,0],[0,0,0,0]],
    [[0,1,1,2,5]])); // [[0,5,5,0],[0,5,5,0],[0,0,0,0]]
```

### C++

```cpp
vector<vector<long long>> rectangleUpdates(
    const vector<vector<int>>& a, const vector<vector<int>>& updates) {
    int rows = a.size(), cols = rows ? a[0].size() : 0;
    vector<vector<long long>> D(rows + 1, vector<long long>(cols + 1));
    for (const auto& u : updates) {
        int r1 = u[0], c1 = u[1], r2 = u[2], c2 = u[3];
        long long v = u[4];
        D[r1][c1] += v;
        D[r1][c2+1] -= v;
        D[r2+1][c1] -= v;
        D[r2+1][c2+1] += v;
    }
    vector<vector<long long>> result(rows, vector<long long>(cols));
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            long long top = r ? D[r-1][c] : 0;
            long long left = c ? D[r][c-1] : 0;
            long long overlap = r && c ? D[r-1][c-1] : 0;
            D[r][c] += top + left - overlap;
            result[r][c] = a[r][c] + D[r][c];
        }
    }
    return result;
}
```

For a non-empty grid with `R` rows, `C` columns, and `m` updates, each set of four marks takes `O(1)` time to write. The total work is `O(RC + m)`, with `O(RC)` extra space. The code expects rows of equal length and both endpoints of a rectangle inside the grid. See LC 2536, Increment Submatrices by One.

### 15.4 Pattern D — Difference Array + Binary Search on the Answer

Suppose you want the fewest updates from the start of a list that are enough to meet a goal. If using more updates can never make a working answer fail, use binary search to find the first number of updates that works.

In this example, based on LC 3356, each update `[L,R,v]` lets you subtract any amount from `0` through `v` at each position in the range. You can choose a different amount at each position. Find how many updates from the start of the list are needed to make every value zero.

```text
nums    = [2,0,2]
queries = [[0,2,1],[0,2,1],[1,1,3]]

After first query:     capacity = [1,1,1] -> not enough
After first 2 queries: capacity = [2,2,2] -> enough

Answer = 2
```

```javascript
function minQueriesToZero(nums, queries) {
    const n = nums.length;
    function canZero(k) {
        const diff = new Array(n + 1).fill(0);
        for (let j = 0; j < k; j++) {
            const [L, R, v] = queries[j];
            diff[L] += v;
            diff[R + 1] -= v;
        }
        let available = 0;
        for (let i = 0; i < n; i++) {
            available += diff[i];
            if (available < nums[i]) return false;
        }
        return true;
    }
    if (!canZero(queries.length)) return -1;
    let lo = 0, hi = queries.length;
    while (lo < hi) {
        const mid = lo + Math.floor((hi - lo) / 2);
        if (canZero(mid)) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}

console.log(minQueriesToZero([2,0,2], [[0,2,1],[0,2,1],[1,1,3]])); // 2
```

The code takes `O((n + m) log(m + 2))` time and `O(n)` extra space for `n` values and `m` updates. The check works because each update only gives you more room to subtract, and you can skip extra changes. If a different problem requires you to subtract an exact amount, first check whether using more updates still preserves a working answer. LC 3356 also has a faster one-pass solution.

---

# Part D — Choosing the correct technique

## 16. Prefix Sum vs Difference Array

| Feature | Prefix Sum | Difference Array |
|---|---|---|
| Stores | Cumulative totals | Changes between neighbors or update boundaries |
| Main use | Many range sum queries | Many additive range updates |
| Build | O(n) | O(n) |
| Read range sum | O(1) on static data | Not directly O(1) |
| Record range addition | Generally O(n) if maintaining materialized prefix | O(1) |
| Read arbitrary final point | O(1) using adjacent prefix values | O(n) worst case before reconstruction |
| Materialize final array | O(n) if needed | O(n) |
| Best workload | Static array, many reads | Batch updates, then final values |
| Key formula | P[R+1] − P[L] | D[L] += v; D[R+1] -= v |

Choose by the order of operations. Use prefix sums for questions about fixed values. Use a difference array to save a group of updates until you need the final values.

```text
                   Original Array
                        |
          +-------------+-------------+
          |                           |
        Add                         Subtract
   Previous totals              Previous values
          |                           |
       Prefix Sum               Difference Array
          |                           |
   Fast range queries          Fast range additions
```

### 16.1 How the two methods undo each other

Use the prefix array with one entry per input value.

```text
A = [2,4,1,7,3]
P = [2,6,7,14,17]
D = [2,2,-3,6,-4]

Difference(P) = A
Prefix(D)     = A
```

Subtract two neighboring prefix totals to get the one value added between them. Add up the differences to get back the original value at any position. Each method undoes the other.

### 16.2 Combine Difference Array with Prefix Sum

When all the updates come first and all the questions come after, use both techniques together.

```text
Initial array
     |
Record all updates using difference boundaries  O(m)
     |
Prefix sum of differences + original values     O(n)
     |
Build prefix sums of final values               O(n)
     |
Answer each range query                         O(1)
```

For `n` elements, `m` updates, and `q` questions, the total time is `O(n + m + q)`. The method uses `O(n)` extra space apart from the input and output.

```javascript
const finalArray = applyRangeUpdates([2,4,1,7,3], [[1,3,2]]);
// finalArray = [2,6,3,9,3]
const finalPrefix = buildPaddedPrefix(finalArray);
console.log(rangeSumPadded(finalPrefix, 1, 3)); // 18
```

Build the prefix totals after the last update. If a question comes earlier, it must use the values from that moment. See Section 17.3 for that case.

### Checkpoint — apply updates then answer queries

Start with `[4, -2, 3, 0]`. Add `2` to inclusive indices `[0,2]`, then add `-1` to `[2,3]`. Find the inclusive range sums for `[1,3]` and `[0,0]` after both updates. Write down the stop marker for the update that touches the last index.

<details>
<summary>Show the steps</summary>

| Step | Values |
|---|---|
| Boundary markers, including the sentinel | `[2, 0, -1, -2, 1]` |
| Running change at each original index | `[2, 2, 1, -1]` |
| Final values | `[6, 0, 4, -1]` |
| Padded prefix of the final values | `[0, 6, 6, 10, 9]` |
| Query `[1,3]` | `P[4] - P[1] = 9 - 6 = 3` |
| Query `[0,0]` | `P[1] - P[0] = 6 - 0 = 6` |

The last update subtracts `1`, so its stop mark adds `1` back at index `4`. This is the extra cell after the last result.

</details>

## 17. Pattern recognition and limitations

### 17.1 How to choose

```text
What does the question ask?
|
+-- Many sums of fixed array ranges?
|      -> Prefix sum array
|
+-- Compare left and right portions at each index?
|      -> Running prefix sum + remaining suffix sum
|
+-- Count subarrays with exact sum K (including negatives)?
|      -> Prefix sum + frequency hash map
|
+-- Longest subarray with exact sum K?
|      -> Prefix sum + earliest index hash map
|
+-- Many add/subtract operations on contiguous ranges?
|      -> Difference array
|
+-- Rectangle sums or rectangle additions?
|      -> 2D prefix sum or 2D difference array
|
+-- Interleaved updates and queries that must be answered now?
       -> Consider Fenwick tree / segment tree
```

### 17.2 Prefix sum vs sliding window vs two pointers

| Technique | Typical signal | Example |
|---|---|---|
| Prefix sum | Repeated sum of arbitrary static ranges | LC 303 |
| Running prefix sum | Compare complementary array portions | LC 2256 |
| Prefix sum + hash map | Exact subarray sum with negative values | LC 560 |
| Fixed sliding window | Consecutive windows of the same length | LC 643 |
| Variable sliding window | Expand/shrink while maintaining a monotonic condition or suitable invariant | LC 209 |
| Two pointers | Move indices to exploit ordering or maintain a relationship | LC 167 |
| Difference array | Batch additive interval updates | LC 1109 |

You can still keep the sum of a fixed-size window when some numbers are negative. The usual grow-and-shrink method for a variable-size window needs a rule that tells you how the sum will move. With zero or positive values, adding an element never lowers the sum. Negative values can break that rule.

### 17.3 When plain Prefix Sum is not sufficient

Changing one element can change every prefix total from that position onward. Updating the saved totals can take `O(n)` time. If updates and questions come in mixed order, a **Fenwick tree** or **segment tree** can keep sums or other combined values up to date.

| Workload | Suitable structure | Update | Query |
|---|---|---|---|
| Static range sums | Prefix sum | — | O(1) range sum |
| Batch range adds, final output | Difference array | O(1) recorded | O(n) reconstruction |
| Point updates, range sums | Fenwick tree | O(log n) | O(log n) |
| Range adds, point queries | Fenwick tree over differences | O(log n) | O(log n) |
| Range adds, range sums | Two Fenwick trees or lazy segment tree | O(log n) | O(log n) |
| Range min/max with suitable updates | Segment tree | Often O(log n) | O(log n) |

The two-mark rule works for adding or subtracting an amount. If an update sets every value in a range, changes its minimum or maximum, or multiplies by zero, use a method built for that operation.

### 17.4 Read a value before all updates are finished

With an update-only difference array, the current value at index `i` is the original value plus the sum of the update marks from `0` through `i`. If you need just one value, you can sum those marks without rebuilding the whole array. That can still take `O(n)` for each question.

For example, start with `[4,1,3]`. Add `2` to `[0,1]`, then read index `1`. You get `3`. Next add `-1` to `[1,2]` and read index `1` again. You get `2`. Each question sees only the updates that came before it.

For many such questions, store the update marks in a Fenwick tree. Each range add changes two positions in the tree, and each question asks for a prefix sum of the marks. With the extra stop cell, both the update and the question take `O(log n)` time.

## 18. Common mistakes and debugging guide

| Mistake | What goes wrong | Correct approach |
|---|---|---|
| Mixing size-n and size-(n+1) prefix formulas | Off-by-one error | State the meaning of P[i] first |
| Accessing `P[L-1]` when L=0 | Invalid index | Check L=0 or use padded prefix |
| Using `P[R]-P[L]` for an inclusive query with padded prefix | Excludes R | Use `P[R+1]-P[L]` |
| Using prefix sums after changing the original array | Stale results | Rebuild or use a dynamic structure |
| Using `int` for large C++ sums | Overflow | Use `long long` when needed |
| Forgetting `{0:1}` in frequency map | Misses subarrays starting at index 0 | Seed the empty prefix |
| Inserting current sum before looking up | Counts an empty subarray when k=0 | Query before insertion |
| Overwriting earliest prefix index | Incorrect maximum length | Insert only if absent |
| Using negative `%` results directly | Equivalent residues may not match | Normalize with `((s % k)+k)%k` for k>0 |
| Subtracting at R instead of R+1 in an inclusive update | Last element not updated | Stop at R+1 |
| Writing R+1 into size-n difference array when R=n−1 | Invalid index | Bounds check or size n+1 sentinel |
| Using `=` rather than `+=` and `-=` | Overwrites earlier overlapping updates | Accumulate changes |
| Reading the difference array as actual values | Wrong interpretation | Reconstruct with running sum |
| Adding original values twice | Double counting | Distinguish original differences from update-only differences |
| Returning n+1 reconstructed entries | Extra sentinel in result | Return exactly n entries |
| Assuming prefix sums are always increasing | Fails with negative numbers | Prefix sums can rise, fall or repeat |
| Dividing by zero for empty right average | NaN or invalid arithmetic | Apply problem-specific empty-part rule |

### When a number gets too big

For example, n = 100,000 and each value = 100,000 gives a total of `10,000,000,000`, which exceeds the signed 32-bit maximum (`2,147,483,647`).

- C++: use `long long` for sums, differences, counts and intermediate arithmetic when necessary. Convert at least one value to `long long` before subtracting or multiplying large `int` values. Check the problem limits because `long long` also has a maximum value.
- JavaScript: `Number` represents integers exactly only within the safe integer range (up to `Number.MAX_SAFE_INTEGER = 9007199254740991` in magnitude). Use `BigInt` consistently if the problem exceeds safe integer arithmetic. Do not mix `Number` and `BigInt` in arithmetic operations.
- The number of subarrays itself can be as large as n(n+1)/2, so counts can overflow even when individual array values are small.

### Debugging checklist

1. Write the original indices above the array.
2. Write what one cell of the prefix or difference array means and how many cells it has.
3. Follow the steps for an ordinary range, a range starting at `0`, a range ending at `n - 1`, and a range with just one element.
4. Check negative values, zeros, and overlapping updates.
5. Compare your result with the direct method on a small input.
6. Check that the number type can hold the totals and confirm whether you can change the input.

---

# Part E — Examination and Interview Preparation

## 19. Exam-ready answers

### Q1. Define Prefix Sum. (2 marks)

A prefix sum is the total from the first value through a chosen index. For example, `P[i] = A[0] + A[1] + ... + A[i]`. For a fixed array, it takes `O(n)` time to build the totals and `O(1)` time to answer each range sum question.

### Q2. Define Difference Array. (2 marks)

A difference array keeps the first value and stores the change from the previous value at each later index. Each range add changes two marks. A running total gives you the actual values back.

### Q3. Write the algorithm for Prefix Sum. (5 marks)

```text
ALGORITHM BuildPrefix(A, n)
    Create P of size n + 1
    P[0] = 0
    FOR i = 0 TO n - 1
        P[i + 1] = P[i] + A[i]
    END FOR
    RETURN P
END ALGORITHM

ALGORITHM RangeSum(P, L, R)
    RETURN P[R + 1] - P[L]
END ALGORITHM
```

Example: `A = [2,4,1,7,3]`, `P = [0,2,6,7,14,17]`. Query [1,3] returns `P[4] - P[1] = 14 - 2 = 12`. Construction O(n) time and O(n) space; query O(1) time.

### Q4. Explain Difference Array with an algorithm and example. (5 marks)

```text
ALGORITHM ApplyRangeUpdates(A, n, updates)
    Create D of size n + 1, initialized to zero
    FOR each (L, R, v) in updates
        D[L] = D[L] + v
        D[R + 1] = D[R + 1] - v
    END FOR

    running = 0
    FOR i = 0 TO n - 1
        running = running + D[i]
        A[i] = A[i] + running
    END FOR
    RETURN A
END ALGORITHM
```

Example: starting with `[0,0,0,0,0]`, add 3 to [1,3]. Difference markers `[0,3,0,0,-3,0]` produce final array `[0,3,3,3,0]`. Each recorded update takes O(1) time. For m updates, the complete algorithm takes O(n+m) time and O(n) auxiliary space.

### Q5. Explain the difference between Prefix Sum and Difference Array. (5 marks)

For questions about a fixed array, save prefix totals in one `O(n)` pass, then answer each sum question in `O(1)` time. For a group of range adds, record each update in `O(1)` time with a difference array, then spend `O(n)` time finding the final values.

### Q6. Explain both techniques with proof, complexity and applications. (10 marks)

Suggested structure for a long-answer question:

1. Define both techniques.
2. Draw one indexed example for each technique.
3. Show why `P[R+1] - P[L]` leaves only the values inside the range.
4. Show where to start and stop an update that includes both ends.
5. Write the steps for building the arrays, finding a sum, recording an update, and getting the final values.
6. Show which values cancel and why the result is correct.
7. Compare time and space complexities.
8. Explain when to use each method and what changes if updates and questions arrive in mixed order.

## 20. Technical interview questions and answers

| Question | Interview-ready answer |
|---|---|
| What is a prefix sum? | The total from index 0 through a chosen position. |
| Why does a range sum take O(1)? | After preprocessing, subtract the prefix before L from the prefix through R. Only two reads and one subtraction are needed. |
| Why use n+1 cells? | The extra prefix cell holds the initial zero. The extra difference cell holds a stop mark after the last element. |
| Does prefix sum work with negative numbers? | Yes. Its cancellation identity is valid regardless of signs. |
| Must we create a prefix array? | No. If only the current cumulative sum matters, one running variable is sufficient. |
| What is a suffix sum? | A cumulative sum from a position to the end, built from right to left. |
| How to calculate a right sum without a suffix array? | Subtract the appropriate prefix from the original total. Include or exclude the current element as required. |
| Why seed the frequency map with zero? | It represents the empty prefix and detects subarrays starting at index 0. |
| Why look up the total before storing the current one? | With k=0, a total could match itself and count an empty subarray. |
| What should the map store? | To count subarrays, store how often each total appeared. To find the longest one, store the first index where each total appeared. |
| Can ordinary sliding window solve exact-sum problems with negatives? | Not generally with a sum-based variable window; prefix sum + hash map is often appropriate. |
| Why subtract at R+1? | Because an inclusive range must still receive the update at R; cancellation begins at the next element. |
| How do overlapping updates work? | Boundary changes add together; the running sum combines their effects. |
| Can range updates be negative? | Yes. A negative update starts with a negative marker and ends with a positive cancellation. |
| Is difference-array range update really O(1)? | Recording the two markers is O(1); materializing all updated values is O(n). |
| Can you query a difference array before reconstruction? | A point value requires a prefix sum of differences; naive lookup can take O(n). A Fenwick tree can improve this. |
| Why do 2D prefix sums subtract the overlap? | Top and left rectangles both include the top-left overlap; subtract once to avoid double counting. |
| Can prefix sum answer arbitrary range minimum by subtraction? | No. Min/max do not have the inverse property needed for prefix cancellation. |
| What if updates and questions come in mixed order? | Use a Fenwick tree or segment tree if you need sums from the current values after each update. |
| When do you use a sparse difference array? | When coordinate space is large but the number of boundaries is small. Sort event coordinates and sweep. |

### Interview explanation template

Use the following reasoning when asked to solve a relevant problem aloud:

1. State the brute-force approach and its complexity.
2. Identify repeated calculations or repeated range modifications.
3. Say what each saved total or update mark means.
4. Show where the formula comes from and which indices it includes.
5. Walk through a small example.
6. Cover edge cases and overflow.
7. Give the time and extra space costs.

---

<a name="21-leetcode-practice-roadmap"></a>

## 21. Practice Roadmap

Each row tells you what to practice. Use the Easy, Medium, and Hard groups as a study order. The LeetCode and HackerRank problems use their platform labels. For the other sites, the group shows where the problem fits in this chapter.

A first pass through the patterns:

1. Build a [running sum](#7-running-prefix-sum-space-optimized), then answer [range sums using an extra zero](#6-prefix-sum-with-an-extra-zero-size-n--1).
2. Practice [splitting the array](#8-suffix-sum-and-leftright-partition), then decide what to save in a map for a [count](#93-pattern-c--count-subarrays-with-sum-k-prefix-sum--hash-map) or a [length](#94-pattern-d--longest-subarray-with-a-given-sum).
3. Try a [remainder problem](#95-pattern-e--prefix-sum--modulo) and a [target XOR problem](#count-subarrays-with-xor-equal-to-a-target).
4. Practice [start and stop marks](#13-record-an-inclusive-range-add-in-o1) in one dimension, then try [rectangle sums](#98-pattern-h--2d-prefix-sum-matrix) and [rectangle updates](#153-pattern-c--2d-difference-array-rectangle-updates).
5. When those feel familiar, try [maximum subarray sum](#99-pattern-i--maximum-subarray-sum), [sweep line](#152-pattern-b--sparse-difference-array--sweep-line), and [questions between updates](#174-read-a-value-before-all-updates-are-finished). The [deque pattern](#910-pattern-j--keep-the-useful-prefix-totals-in-a-deque) prepares you for the length-limited and shortest-subarray problems.

### Easy

Practice what each saved total means. Start with a running sum, then try a range that begins at the first position or has only one value.

| Done | Problem | Platform | Pattern to practice |
|---|---|---|---|
| [ ] | [1480. Running Sum of 1d Array](https://leetcode.com/problems/running-sum-of-1d-array/) | LeetCode | Construct cumulative sums |
| [ ] | [1732. Find the Highest Altitude](https://leetcode.com/problems/find-the-highest-altitude/) | LeetCode | Running sum + maximum |
| [ ] | [303. Range Sum Query - Immutable](https://leetcode.com/problems/range-sum-query-immutable/) | LeetCode | Padded prefix array |
| [ ] | [Static Range Sum Queries](https://cses.fi/problemset/task/1646/) | CSES | Padded prefix sums with positions numbered from 1 |
| [ ] | [724. Find Pivot Index](https://leetcode.com/problems/find-pivot-index/) | LeetCode | Left/right sums |
| [ ] | [Equilibrium Point](https://www.geeksforgeeks.org/problems/equilibrium-point-1587115620/1) | GeeksforGeeks | Compare the two sums without including the current element |
| [ ] | [1991. Find the Middle Index in Array](https://leetcode.com/problems/find-the-middle-index-in-array/) | LeetCode | Equilibrium index |
| [ ] | [2574. Left and Right Sum Differences](https://leetcode.com/problems/left-and-right-sum-differences/) | LeetCode | Prefix and suffix |
| [ ] | [1588. Sum of All Odd Length Subarrays](https://leetcode.com/problems/sum-of-all-odd-length-subarrays/) | LeetCode | Subarray sums; contribution counting alternative |
| [ ] | [1422. Maximum Score After Splitting a String](https://leetcode.com/problems/maximum-score-after-splitting-a-string/) | LeetCode | Prefix counts |
| [ ] | [1413. Minimum Value to Get Positive Step by Step Sum](https://leetcode.com/problems/minimum-value-to-get-positive-step-by-step-sum/) | LeetCode | Minimum running sum |
| [ ] | [1854. Maximum Population Year](https://leetcode.com/problems/maximum-population-year/) | LeetCode | Interval event counts |
| [ ] | [1893. Check if All the Integers in a Range Are Covered](https://leetcode.com/problems/check-if-all-the-integers-in-a-range-are-covered/) | LeetCode | Coverage counts |

### Medium

Choose what to store for each problem. Look for counts, first positions, smallest totals, or start and stop marks.

| Done | Problem | Platform | Pattern to practice |
|---|---|---|---|
| [ ] | [2256. Minimum Average Difference](https://leetcode.com/problems/minimum-average-difference/) | LeetCode | Running prefix and suffix averages |
| [ ] | [2270. Number of Ways to Split Array](https://leetcode.com/problems/number-of-ways-to-split-array/) | LeetCode | Compare split sums |
| [ ] | [53. Maximum Subarray](https://leetcode.com/problems/maximum-subarray/) | LeetCode | Keep the smallest earlier prefix total |
| [ ] | [3026. Maximum Good Subarray Sum](https://leetcode.com/problems/maximum-good-subarray-sum/) | LeetCode | Keep the smallest earlier prefix for each possible first value |
| [ ] | [238. Product of Array Except Self](https://leetcode.com/problems/product-of-array-except-self/) | LeetCode | Related prefix/suffix product technique |
| [ ] | [1310. XOR Queries of a Subarray](https://leetcode.com/problems/xor-queries-of-a-subarray/) | LeetCode | Prefix XOR |
| [ ] | [Count Subarrays with Given XOR K](https://takeuforward.org/practice/dsa/count-subarrays-with-given-xor-k) | takeUforward | Count earlier prefix XORs that match the needed value |
| [ ] | [560. Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/) | LeetCode | Prefix sum + frequency map |
| [ ] | [525. Contiguous Array](https://leetcode.com/problems/contiguous-array/) | LeetCode | Transform values; earliest prefix index |
| [ ] | [Largest Subarray with 0 Sum](https://www.geeksforgeeks.org/problems/largest-subarray-with-0-sum/1) | GeeksforGeeks | Save the first position of each prefix sum |
| [ ] | [Longest Subarray with Sum K](https://takeuforward.org/practice/dsa/longest-subarray-with-sum-k) | takeUforward | Use the earliest matching prefix when values can be negative |
| [ ] | [974. Subarray Sums Divisible by K](https://leetcode.com/problems/subarray-sums-divisible-by-k/) | LeetCode | Prefix remainder frequency |
| [ ] | [523. Continuous Subarray Sum](https://leetcode.com/problems/continuous-subarray-sum/) | LeetCode | Remainder + earliest index |
| [ ] | [1248. Count Number of Nice Subarrays](https://leetcode.com/problems/count-number-of-nice-subarrays/) | LeetCode | Transform to 0/1, count exact sum |
| [ ] | [930. Binary Subarrays With Sum](https://leetcode.com/problems/binary-subarrays-with-sum/) | LeetCode | Prefix counts; sliding window alternative |
| [ ] | [304. Range Sum Query 2D - Immutable](https://leetcode.com/problems/range-sum-query-2d-immutable/) | LeetCode | 2D prefix sum |
| [ ] | [1314. Matrix Block Sum](https://leetcode.com/problems/matrix-block-sum/) | LeetCode | 2D rectangle queries |
| [ ] | [2438. Range Product Queries of Powers](https://leetcode.com/problems/range-product-queries-of-powers/) | LeetCode | Prefix sums of exponents; modular exponentiation |
| [ ] | [370. Range Addition](https://leetcode.com/problems/range-addition/) | LeetCode | Classic range update template (Premium) |
| [ ] | [Max Occured in n Ranges](https://www.geeksforgeeks.org/problems/maximum-occured-integer4602/1) | GeeksforGeeks | Track how many ranges cover each position with start and stop marks |
| [ ] | [1109. Corporate Flight Bookings](https://leetcode.com/problems/corporate-flight-bookings/) | LeetCode | 1-indexed range updates |
| [ ] | [1094. Car Pooling](https://leetcode.com/problems/car-pooling/) | LeetCode | Half-open intervals, capacity |
| [ ] | [2381. Shifting Letters II](https://leetcode.com/problems/shifting-letters-ii/) | LeetCode | Difference array + modulo |
| [ ] | [2536. Increment Submatrices by One](https://leetcode.com/problems/increment-submatrices-by-one/) | LeetCode | 2D difference array |
| [ ] | [3355. Zero Array Transformation I](https://leetcode.com/problems/zero-array-transformation-i/) | LeetCode | Range decrement capacity |
| [ ] | [3356. Zero Array Transformation II](https://leetcode.com/problems/zero-array-transformation-ii/) | LeetCode | Difference array + feasibility search |
| [ ] | [1093. Statistics from a Large Sample](https://leetcode.com/problems/statistics-from-a-large-sample/) | LeetCode | Cumulative frequencies |
| [ ] | [307. Range Sum Query - Mutable](https://leetcode.com/problems/range-sum-query-mutable/) | LeetCode | Fenwick/segment tree extension |
| [ ] | [731. My Calendar II](https://leetcode.com/problems/my-calendar-ii/) | LeetCode | Sparse difference events; dynamic overlap |

### Hard

Add a second idea when one pass or a simple map is not enough. Some tasks need a deque, a Fenwick tree, or a different way to track which earlier positions are still allowed.

| Done | Problem | Platform | Pattern to practice |
|---|---|---|---|
| [ ] | [862. Shortest Subarray with Sum at Least K](https://leetcode.com/problems/shortest-subarray-with-sum-at-least-k/) | LeetCode | Prefix sum + monotonic deque |
| [ ] | [Maximum Subarray Sum II](https://cses.fi/problemset/task/1644/) | CSES | Find the smallest prefix among starts that satisfy the length limits |
| [ ] | [1074. Number of Submatrices That Sum to Target](https://leetcode.com/problems/number-of-submatrices-that-sum-to-target/) | LeetCode | Matrix compression + hash map |
| [ ] | [327. Count of Range Sum](https://leetcode.com/problems/count-of-range-sum/) | LeetCode | Prefix sums + merge sort / ordered structures |
| [ ] | [732. My Calendar III](https://leetcode.com/problems/my-calendar-iii/) | LeetCode | Sweep line or dynamic segment tree |
| [ ] | [995. Minimum Number of K Consecutive Bit Flips](https://leetcode.com/problems/minimum-number-of-k-consecutive-bit-flips/) | LeetCode | Greedy + range flip parity / difference events |
| [ ] | [Array Manipulation](https://www.hackerrank.com/challenges/crush/problem) | HackerRank | Record the updates, then keep the largest running value |
| [ ] | [Range Update Queries](https://cses.fi/problemset/task/1651) | CSES | Use a Fenwick tree over difference marks for queries between updates |

### Self-test exercises (solve before checking examples)

| Task | Input | Expected result |
|---|---|---|
| Build padded prefix | [3,-2,5,0] | [0,3,1,6,6] |
| Range sum [1,3] | [3,-2,5,0] | 3 |
| Build differences | [5,5,2,9] | [5,0,-3,7] |
| Reconstruct | [3,0,-2,4] | [3,3,1,5] |
| Count sum=0 subarrays | [0,0,0] | 6 |
| Range adds | [0,0,0,0], [[0,2,3],[2,3,-1]] | [3,3,2,-1] |
| Count subarrays divisible by 3 | [3,1,2] | 3 |
| Last-index minimum average difference | [0,1] | 1 |

---

## 22. Final Cheat Sheet

### 1D formulas (zero-based original array)

```text
INCLUSIVE PREFIX (size n)
P[0] = A[0]                              if n > 0
P[i] = P[i-1] + A[i]                     i >= 1
Sum(L,R) = P[R] - P[L-1]                 L > 0
Sum(0,R) = P[R]

PADDED PREFIX (size n+1)
P[0] = 0
P[i+1] = P[i] + A[i]
Sum(L,R) = P[R+1] - P[L]                 inclusive [L,R]
Sum(L,R) = P[R] - P[L]                   half-open [L,R)
Total = P[n]

PADDED SUFFIX
S[n] = 0
S[i] = A[i] + S[i+1]
Left including i = P[i+1]
Right excluding i = P[n] - P[i+1] = S[i+1]

DIFFERENCE OF ORIGINAL ARRAY (size n)
D[0] = A[0]                              if n > 0
D[i] = A[i] - A[i-1]                     i >= 1
A[i] = running sum of D through i

UPDATE-ONLY DIFFERENCE (size n+1, initialized to 0)
Add v on inclusive [L,R]:
    D[L] += v
    D[R+1] -= v
Add v on half-open [L,R):
    D[L] += v
    D[R] -= v
Final A[i] = Original A[i] + running sum of D through i

EXACT SUBARRAY SUM K
sum += A[i]
count += frequency[sum - K]
frequency[sum]++
Initialize frequency[0] = 1

LONGEST SUBARRAY SUM K
Store first occurrence of each running sum
Initialize firstIndex[0] = -1
If sum-K exists: length = i - firstIndex[sum-K]
```

### 2D formulas

```text
PADDED 2D PREFIX
P[r+1][c+1] = A[r][c] + P[r][c+1] + P[r+1][c] - P[r][c]

Inclusive rectangle (r1,c1) to (r2,c2):
Sum = P[r2+1][c2+1] - P[r1][c2+1] - P[r2+1][c1] + P[r1][c1]

PADDED 2D DIFFERENCE
D[r1][c1]         += v
D[r1][c2+1]       -= v
D[r2+1][c1]       -= v
D[r2+1][c2+1]     += v

Reconstruct the first rows × cols cells using 2D prefix sum.
```

### Complexity revision table

| Algorithm | Time | Auxiliary space |
|---|---|---|
| Build 1D prefix | O(n) | O(n) |
| Range query (after prefix build) | O(1) | O(1) per query |
| Running prefix + suffix comparison | O(n) | O(1) |
| Prefix sum + hash map | Expected O(n) | O(n) |
| Build 1D difference | O(n) | O(n) |
| m batch range updates + reconstruct | O(n+m) | O(n) |
| Build 2D prefix (R × C) | O(RC) | O(RC) |
| Query rectangle (after build) | O(1) | O(1) per query |
| m rectangle updates + reconstruct | O(RC+m) | O(RC) |
| Sparse sweep line (m intervals) | Expected O(m log m) | O(m) |

## 23. Mastery checklist

- [ ] I can explain prefix, suffix, and contiguous subarray.
- [ ] I can construct both size-n and padded size-(n+1) prefix arrays.
- [ ] I can derive the inclusive range query without memorizing it.
- [ ] I understand why a running sum can replace a prefix array in some problems.
- [ ] I can solve left/right split problems and handle empty portions.
- [ ] I know why frequency maps are initialized with a zero prefix.
- [ ] I can count subarrays and find their maximum length with different map strategies.
- [ ] I can put remainders in the range `0` to `k - 1` and use prefix XOR to remove an earlier total.
- [ ] I can build a difference array and get the original values back.
- [ ] I can explain why a range update stops at R+1.
- [ ] I can handle overlapping, negative, and full-array updates.
- [ ] I can distinguish inclusive and half-open interval updates.
- [ ] I can derive all four terms in 2D prefix queries and rectangle updates.
- [ ] I know when a Fenwick tree or segment tree is more suitable.
- [ ] I can explain correctness and complexity in an interview or exam.

---

**Remember** two prefix totals give you a range sum. Two marks record a range add. Before writing either formula, point to the first and last index in your range.
