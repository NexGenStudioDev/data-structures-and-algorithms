# Prefix Sum & Difference Array — Complete DSA Notes

Prefix sums turn repeated range reads into two lookups and a subtraction. Difference arrays turn repeated range additions into two boundary changes and one final scan. Both use the same idea of accumulating or canceling changes.

This chapter starts with zero-based indexing and builds up to JavaScript and C++ templates, hash maps, sweep lines, and 2D grids. It assumes you know arrays, loops, and basic Big-O notation.

---

## Start here

| What you want to do | Where to begin |
|---|---|
| Sum a range in a fixed array | [Padded prefix sums](#6-prefix-sum-with-an-extra-zero-size-n--1) |
| Add values to several ranges, then read the final array | [Difference array markers](#13-record-an-inclusive-range-add-in-o1) and [overlapping updates](#142-detailed-dry-run-with-overlapping-updates) |
| Count subarrays with a given sum | [Prefix sum and a frequency map](#93-pattern-c--count-subarrays-with-sum-k-prefix-sum--hash-map) |
| Revise before an interview or exam | [Cheat sheet](#22-final-cheat-sheet) and [worked checkpoint](#checkpoint--apply-updates-then-answer-queries) |

This chapter includes runnable [JavaScript](./code/index.js) and [Python](./code/index.py) examples and reusable [C++](./code/index.cpp) functions. The chapter templates usually assume valid input ranges. The linked range-add implementations start from a zero baseline. Section 14 also shows how to apply those changes to an existing array.

## Table of Contents

| Part | Topics |
|---|---|
| A | [Foundations](#1-foundations) |
| B | [Prefix Sum](#2-what-is-prefix-sum) — motivation, construction, range queries, indexing, running sum, suffix sum |
| B (continued) | [Prefix Sum Patterns](#9-prefix-sum-patterns) — partition, hash map, modulo, frequency, XOR, 2D |
| C | [Difference Array](#10-what-is-a-difference-array) — construction, range updates, boundary cancellation, reconstruction |
| C (continued) | [Advanced Difference Arrays](#15-advanced-difference-arrays) — 2D, sweep line, binary search on answers |
| D | [Comparison and Selection](#16-prefix-sum-vs-difference-array) |
| E | [Exam and Interview Preparation](#19-exam-ready-answers) |
| E (continued) | [Practice Roadmap](#21-leetcode-practice-roadmap) and [Cheat Sheet](#22-final-cheat-sheet) |

---

# Part A — Foundations

## 1. Foundations

### 1.1 What is a prefix, suffix and subarray?

A **prefix** starts at the beginning of an array. A **suffix** ends at the last element. A **subarray** is a contiguous portion of the array (its elements must be consecutive).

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

### 1.2 Range and indexing conventions

Throughout these notes, the original array uses **zero-based indexing**. An inclusive range `[L,R]` includes both endpoints.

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

A half-open range `[L,R)` includes `L` but excludes `R`. Its length is `R - L`. We use inclusive ranges unless stated otherwise. Valid non-empty ranges satisfy `0 <= L <= R < n`.

### 1.3 What is a range query? What is a range update?

| Operation | Example | Purpose |
|---|---|---|
| Range sum query | Find sum from index 1 to 3 | Read values |
| Range update | Add 5 to every element from index 1 to 3 | Change values |
| Point query | Read index 2 | Read one value |
| Point update | Add 5 to index 2 | Change one value |

These two questions motivate the entire chapter:

- How can we answer many **range sum queries** without repeatedly calculating sums? → Prefix Sum.
- How can we apply many **range addition updates** without repeatedly visiting every affected element? → Difference Array.

---

# Part B — Prefix Sum

<a name="prefix-sum"></a>

## 2. What is Prefix Sum?

A prefix sum is the cumulative sum of elements from the beginning of an array to a particular position.

In simple words: **previous total + current element = new total**.

### Real-life example

Imagine tracking your daily savings:

| Day | Today's savings | Total savings so far |
|---|---:|---:|
| 1 | 10 | 10 |
| 2 | 20 | 30 |
| 3 | 5 | 35 |
| 4 | 15 | 50 |
| 5 | 10 | 60 |

The last column is the prefix sum. If you want to know how much you saved on days 3–5, subtract the total at the end of day 2 from the total at the end of day 5: `60 - 30 = 30`.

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

Mathematically, the inclusive prefix sum at index `i` is:

$$P[i]=\sum_{k=0}^{i} A[k]$$

The recurrence (relationship between the current and previous values) is:

$$P[0]=A[0]$$

$$P[i]=P[i-1]+A[i]\quad (i\geq1)$$

The first prefix value is the first array element, not necessarily zero. The final prefix value is the total sum of the array.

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

For every query, traverse from `L` to `R` and add every element.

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

One query costs O(R − L + 1), which is O(n) in the worst case. For `q` queries the worst-case time is O(nq).

### 3.2 The optimization idea

Many queries contain overlapping elements. Instead of adding those same elements again, store their cumulative sums once and subtract the unwanted portion.

For `n = 100,000` and `q = 100,000`, if every brute-force query covers the whole array:

```text
Brute force: n × q = 10,000,000,000 element visits
Prefix sum:  n + q = 200,000 build iterations/query operations
```

These are simplified operation counts, not execution-time measurements.

| Approach | Preprocessing | Per query | q queries including build | Auxiliary space |
|---|---|---|---|---|
| Brute force | None | O(n) worst case | O(nq) | O(1) |
| Prefix sum | O(n) | O(1) | O(n + q) | O(n) |

Prefix sum is especially useful when there are many queries and the array does not change between them. For one short query, direct summation may be simpler.

---

## 4. Constructing a Prefix Sum Array (size n)

### 4.1 Algorithm

1. Create a prefix array of the same size as the input.
2. If the array is empty, return an empty prefix array.
3. Set `prefix[0] = nums[0]`.
4. Traverse from index 1 and store `prefix[i - 1] + nums[i]`.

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

### 4.2 Detailed dry run

Input: `[2,4,1,7,3]`.

| Step | i | nums[i] | Calculation | Prefix state |
|---|---:|---:|---|---|
| Initial | — | — | Allocate | `[0,0,0,0,0]` |
| First value | 0 | 2 | P[0] = 2 | `[2,0,0,0,0]` |
| 1 | 1 | 4 | 2 + 4 = 6 | `[2,6,0,0,0]` |
| 2 | 2 | 1 | 6 + 1 = 7 | `[2,6,7,0,0]` |
| 3 | 3 | 7 | 7 + 7 = 14 | `[2,6,7,14,0]` |
| 4 | 4 | 3 | 14 + 3 = 17 | `[2,6,7,14,17]` |

### 4.3 Why does this work? (Loop invariant)

A loop invariant is a property that remains true after every iteration.

- Base case: `prefix[0] = nums[0]`, which is the sum of the first element.
- Inductive step: if `prefix[i-1]` is the sum of elements from 0 through `i-1`, adding `nums[i]` gives exactly the sum from 0 through `i`.
- Therefore every prefix value is correct.

Time complexity: **O(n)**. Auxiliary space: **O(n)** for the new array.

---

## 5. Range Sum using Prefix Sum

### 5.1 Mathematical derivation (size n convention)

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

If `L = 0`, there is nothing to subtract:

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

These query functions assume valid indices and use the size-n prefix array from Section 4.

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

This is a common interview and competitive-programming convention because it eliminates the special case for `L = 0`.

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

Think of a padded prefix index as the boundary after that many elements. The first boundary of inclusive `[L,R]` is `L`. Its second boundary is `R + 1`.

![For the array 2, 4, 1, 7, 3, inclusive indices 1 through 3 sit between P[1] and P[4]. Subtracting 2 from 14 gives 12.](./Images/padded-prefix-range.png)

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

### 6.1 Compare both conventions

| Property | Inclusive prefix (size n) | Padded prefix (size n+1) |
|---|---|---|
| Meaning of P[i] | Sum through i | Sum of first i elements |
| Initial value | P[0] = A[0] | P[0] = 0 |
| Construction | P[i] = P[i−1] + A[i] | P[i+1] = P[i] + A[i] |
| Inclusive query | P[R] − P[L−1], special-case L=0 | P[R+1] − P[L] |
| Total sum | P[n−1] for non-empty input | P[n] |
| Empty input | [] | [0] |

> Choose one convention and use it consistently. The padded convention is recommended for new range-query implementations, but both are correct.

### 6.2 Practical application: Range Sum Query – Immutable (LC 303)

The constructor performs preprocessing once. Each `sumRange` call takes O(1).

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

These classes reuse the padded builders above. The C++ `int` return matches LC 303's bounded results; for general large inputs, return `long long` instead.

---

## 7. Running Prefix Sum (Space-Optimized)

Do we always need an additional prefix array? **No.** If we only need the current cumulative sum while traversing, a single variable is enough.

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

Time complexity: O(n). Auxiliary space: O(1). However, earlier prefix sums are not stored, so arbitrary historical range queries are not available in O(1).

### 7.1 In-place running sum (LC 1480)

If the task requires returning all prefix sums and allows modifying the input, reuse the input array.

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

The computation is O(n) time and O(1) auxiliary working space. The C++ return-by-value may copy the result (O(n) output storage); the mutation itself needs no extra array. The example uses `int` to match LC 1480; use a wider type if the constraints demand it. Do not mutate the original array if later code needs its original values.

---

## 8. Suffix Sum and Left–Right Partition

A suffix sum is the cumulative sum from a position to the end of the array. Construct it from right to left.

```text
Index:      0    1    2    3    4
Array:     [2,   4,   1,   7,   3]
Prefix:    [2,   6,   7,  14,  17]  --->
Suffix:    [17, 15,  11,  10,   3]  <---
```

$$S[n-1]=A[n-1]$$

$$S[i]=A[i]+S[i+1]$$

A padded suffix array uses `S[n] = 0`, making the recurrence valid for all original indices.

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

For a partition at index `i`:

| Partition definition | Using padded prefix P |
|---|---|
| Left including i | P[i+1] |
| Left excluding i | P[i] |
| Right including i | P[n] − P[i] |
| Right excluding i | P[n] − P[i+1] |

The problem statement decides whether the current element belongs to the left part, the right part, or neither. Never assume the same convention for every question.

### 8.1 Running left and right sums

If each split is evaluated in order, two variables can replace both arrays.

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

Prefix sum is a family of techniques. Recognizing which variation is needed is more important than memorizing code.

### 9.1 Pattern A — Compare left and right sums (LC 724, LC 1991)

A pivot index has equal sums strictly to its left and strictly to its right. The pivot element belongs to neither side.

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

Unlike a pivot index, Minimum Average Difference includes the current element in the left portion. This is the running prefix sum pattern with a remaining suffix sum.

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

These functions assume a non-empty array of non-negative integers, as in LC 2256. For non-negative integers, C++ integer division rounds down; for negative numbers, it truncates toward zero and is not generally equivalent to floor.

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

**Important:** The last index is valid. The issue there is division by zero, not out-of-bounds array access. For `[0,1]`, the last index is the answer. A strict `<` comparison retains the smallest index on ties.

### 9.3 Pattern C — Count subarrays with sum K (Prefix Sum + Hash Map)

Representative problem: LC 560, Subarray Sum Equals K.

We want the number of contiguous subarrays whose sum equals `k`, even when negative numbers are present.

Using the padded prefix convention, the sum from L through R is:

$$P[R+1]-P[L]=k$$

Rearrange:

$$\boxed{P[L]=P[R+1]-k}$$

At the current index, calculate the running sum. Every previous prefix equal to `runningSum - k` identifies one valid subarray ending at this index. Store frequencies because the same prefix can occur multiple times.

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

Before processing any element, the empty prefix has sum 0. It must be counted once so that a subarray starting at index 0 is detected. For example, `[3]` with `k = 3` has one valid subarray.

### Why look up before inserting the current prefix?

If `k = 0`, inserting the current prefix first would allow it to match itself. That represents an empty subarray, which must not be counted.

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

Expected O(n) time with hash map operations, O(n) auxiliary space. C++ unordered-map operations can degrade in pathological collision cases. The brute-force incremental sum approach takes O(n²) time and O(1) space; a naive approach that recomputes each subarray from scratch takes O(n³).

### Negative numbers and repeated prefixes

```text
nums = [1, -1, 0], k = 0
prefix = [0, 1, 0, 0]

Valid subarrays: [1,-1], [0], [1,-1,0]
Answer = 3
```

A standard sum-based variable sliding window is not reliable with arbitrary negative numbers because expanding or shrinking can change the sum in either direction. Prefix sum + hash map handles them naturally.

### 9.4 Pattern D — Longest subarray with a given sum

To count subarrays, store frequencies. To maximize length, store the **earliest index** of each running prefix sum. Use index `-1` to represent the empty prefix (before index 0).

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

For LC 525 (Contiguous Array), transform each `0` into `-1` and each `1` into `+1`. The longest subarray with equal counts of 0 and 1 becomes the longest zero-sum subarray. Expected O(n) time and O(n) space.

### 9.5 Pattern E — Prefix Sum + Modulo

Representative problem: LC 974, Subarray Sums Divisible by K.

If two prefix sums have the same remainder modulo a positive integer k, their difference is divisible by k.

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

For the same example, the normalized prefix remainders are `[0,4,4,4,2,4,0]`. Remainder 4 occurs four times, giving 6 pairs; remainder 0 occurs twice, giving 1 pair; total 7. Normalize remainders in JavaScript and C++ because `%` can return a negative remainder. The code assumes `k > 0`.

Expected O(n) time, O(min(n+1,k)) auxiliary space for the map.

### 9.6 Pattern F — Prefix Frequency / Counting

Sometimes we need a count rather than the sum of raw values. Replace each element with an indicator: `1` if it satisfies a condition, otherwise `0`.

```text
nums:       [2, 5, 3, 8, 6]
Is even:    [1, 0, 0, 1, 1]
Prefix:  [0, 1, 1, 1, 2, 3]   (padded)

Count even numbers in [1,4] = P[5] - P[1] = 3 - 1 = 2
```

Use the padded prefix builder on `nums.map(x => x % 2 === 0 ? 1 : 0)` in JavaScript. This also works for counting occurrences of a particular character, vowel, category, or predicate. For multiple fixed categories, build one prefix per category; with c categories, preprocessing and space are O(nc), and each category query is O(1).

### 9.7 Pattern G — Prefix XOR

XOR is not addition, but a similar prefix technique works because `x ^ x = 0` and `x ^ 0 = x`.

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

This solves the core of LC 1310. JavaScript bitwise operators use signed 32-bit integers (use BigInt consistently for wider integer XOR). Not every prefix operation has such an inverse: prefix minimum or maximum cannot generally answer arbitrary range min/max by subtraction.

### 9.8 Pattern H — 2D Prefix Sum (Matrix)

In a matrix, a 2D prefix sum allows us to answer the sum of a rectangular region in O(1) after O(rows × cols) preprocessing.

Use a padded matrix `P` of size `(rows+1) × (cols+1)`. `P[r][c]` stores the sum of the first r rows and c columns (original rows 0 through r−1, columns 0 through c−1).

```text
Original matrix A          Padded prefix matrix P

      0  1  2                     0  1  2  3
  0 [ 1  2  3 ]               0 [ 0  0  0  0 ]
  1 [ 4  5  6 ]               1 [ 0  1  3  6 ]
  2 [ 7  8  9 ]               2 [ 0  5 12 21 ]
                               3 [ 0 12 27 45 ]
```

### Construction: inclusion–exclusion

To construct `P[r+1][c+1]`, add the top rectangle, the left rectangle and the current cell. The top-left overlap was counted twice, so subtract it once.

$$\boxed{P[r+1][c+1]=A[r][c]+P[r][c+1]+P[r+1][c]-P[r][c]}$$

```text
Top rectangle + Left rectangle − Top-left overlap + Current cell
```

At original cell (1,1): `5 + P[1][2] + P[2][1] - P[1][1] = 5 + 3 + 5 - 1 = 12`.

### Query formula (inclusive coordinates)

Top-left `(r1,c1)`, bottom-right `(r2,c2)`:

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

Assumes a rectangular matrix and valid query coordinates. Build O(rows × cols), auxiliary space O(rows × cols) for non-empty dimensions, query O(1). In JavaScript, do not use `Array(rows).fill(Array(cols).fill(0))` because every row would reference the same inner array.

---

# Part C — Difference Array

<a name="difference-array"></a>

## 10. What is a Difference Array?

A difference array stores the change between each element and its previous element rather than the cumulative total.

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

A negative difference simply means the original value decreased at that position. A difference array is NOT a sorted array and is NOT the absolute difference between adjacent values.

### Real-life analogy

Imagine a shop where the daily number of active subscriptions changes:

```text
Day:                1   2   3   4   5
Change today:      +3  +0  +2  -1  +0
Active total:       3   3   5   4   4
```

The changes are the difference representation. The running total reconstructs the active subscriptions. In a range update, we similarly mark when an added value starts and when it stops.

## 11. Why do we need Difference Array?

Consider an array with many range updates. Every update `[L,R,value]` means **add value to all indices from L through R** (inclusive).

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

For `m` updates, time is O(n + sum of updated range lengths), or O(n + nm) worst case. Auxiliary space is O(1) excluding the returned copy, or O(n) if that copy is counted.

We can optimize each additive range update to two constant-time boundary changes and reconstruct the final array once.

## 12. Constructing and reconstructing a Difference Array

### 12.1 Construction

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

### 12.2 Reconstructing the original array

Take a running prefix sum of the difference array.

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

### 12.3 Why are they inverse operations?

When we add the differences, all intermediate terms cancel:

$$A[0]+(A[1]-A[0])+(A[2]-A[1])+\cdots+(A[i]-A[i-1])=A[i]$$

This is called a **telescoping sum**.

```text
Original array -- Difference --> Changes
Original array <-- Prefix sum -- Changes

[2,4,1,7,3] --> [2,2,-3,6,-4]
[2,4,1,7,3] <-- [2,2,-3,6,-4]
```

Construction and reconstruction each take O(n) time and O(n) space for a new array. Reconstruction can also be done in-place with O(1) extra working space.

## 13. Record an inclusive range add in O(1)

Add `value` to the marker at `L` and subtract it at `R + 1`. The first marker starts the effect. The second stops it at the first index after the range.

| Difference array length | Start marker | Stop marker |
|---|---|---|
| `n + 1` with a sentinel | `D[L] += value` | Always write `D[R + 1] -= value` |
| `n` | `D[L] += value` | Write `D[R + 1] -= value` when `R + 1 < n` |

With either convention, reconstruct exactly `n` entries. A half-open update `[L,R)` ends before `R`, so its stop marker goes at `R`.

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

The range includes R. A running sum starts applying a difference at its own index. If we subtract at R, the effect stops before R receives it.

```text
Wrong:   D[1] += 5; D[3] -= 5
D:       [0,5,0,-5,0,0]
Result:  [0,5,5, 0,0,0]  // index 3 is missing

Correct: D[1] += 5; D[4] -= 5
D:       [0,5,0,0,-5,0]
Result:  [0,5,5,5, 0,0]
```

### 13.3 Why do interior differences stay the same?

For two neighboring values that both receive `v`, their difference remains unchanged:

$$(A[i]+v)-(A[i-1]+v)=A[i]-A[i-1]$$

Only the boundaries change:

- At L, the current value increases but the previous value does not → add v to D[L].
- At R+1, the previous value increases but the current value does not → subtract v from D[R+1].
- Everywhere else, the changes cancel.

### 13.4 Boundary case: R = n−1

If the update reaches the final element, `R+1 = n`, which is outside a size-n difference array.

```javascript
// Size n difference array
D[L] += value;
if (R + 1 < n) {
    D[R + 1] -= value;
}
```

No stop marker is necessary inside the original array because the effect should continue through its last element.

Alternatively, allocate a difference array of size `n + 1` with one extra sentinel. Then both boundary operations are always valid for valid updates. Reconstruct only the first n positions.

```javascript
const D = new Array(n + 1).fill(0);
D[L] += value;
D[R + 1] -= value;
```

The extra cell is a bookkeeping position, not an additional result element. We use this sentinel approach in the next section.

## 14. Complete optimal Difference Array algorithm

### 14.1 Algorithm for an existing array

We can maintain a zero-initialized difference array for **only the changes**. After all updates, take a prefix sum of those changes and add it to the original values. This avoids converting the original array itself into differences. Alternatively, build the original difference array and apply the same boundary operations directly; reconstruct it without adding the original again.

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

The templates assume valid inclusive updates. For LC 370 (Range Addition), pass an initial array of n zeros. For LC 1109 (Corporate Flight Bookings), convert the 1-indexed endpoints to zero-based first.

### 14.2 Detailed dry run with overlapping updates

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

Notice the sign reversal: stopping a negative update requires adding its opposite. Also, use `+=` and `-=` instead of `=` because multiple updates can share a boundary.

| State | D[0] | D[1] | D[2] | D[3] | D[4] | D[5] (sentinel) |
|---|---:|---:|---:|---:|---:|---:|
| Initial | 0 | 0 | 0 | 0 | 0 | 0 |
| After U1 | 0 | 2 | 0 | 0 | −2 | 0 |
| After U2 | 0 | 2 | 3 | 0 | −2 | −3 |
| After U3 | −1 | 2 | 3 | 1 | −2 | −3 |

**Reconstruction:**

| i | diff[i] | Previous running | New running | Original value | Result[i] |
|---:|---:|---:|---:|---:|---:|
| 0 | −1 | 0 | −1 | 0 | −1 |
| 1 | 2 | −1 | 1 | 0 | 1 |
| 2 | 3 | 1 | 4 | 0 | 4 |
| 3 | 1 | 4 | 5 | 0 | 5 |
| 4 | −2 | 5 | 3 | 0 | 3 |

Final output: `[-1,1,4,5,3]`. Do not return the sentinel.

For the existing input `[2,4,1,7,3]`, add those same cumulative changes element by element to obtain `[1,5,5,12,6]`.

### 14.3 Proof of correctness

Consider a single update `[L,R,v]`. The prefix sum of its boundary markers at position i is:

- 0 when i < L: neither marker has been reached.
- v when L <= i <= R: only the start marker has been reached.
- 0 when i > R: the start and stop markers cancel.

This is exactly the required update. Additions are linear, so the prefix sum of all boundary markers equals the sum of all updates affecting each position. Adding that sum to the original value produces the correct final array.

### 14.4 Complexity

| Operation | Cost |
|---|---|
| Initialize diff | O(n) |
| One range addition | O(1) |
| m range additions | O(m) |
| Reconstruct final array | O(n) |
| Total | O(n + m) |
| Auxiliary space | O(n) |

O(1) is the cost of recording an update, not the cost of immediately producing all updated values. Reconstructing the full array necessarily visits all n output positions.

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

Both versions produce the same result. The difference is that this version already includes the original values in its representation, so you must **not** add them again during reconstruction.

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

An empty array cannot have a valid non-empty range update. Reject invalid ranges if your application accepts untrusted input; algorithm templates normally assume valid inputs under the problem constraints.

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

If the largest location is U and there are m trips, time O(m + U + 1), space O(U + 1). Notice the subtraction happens at `end`, not `end + 1`, because the interval is half-open.

### 15.2 Pattern B — Sparse Difference Array / Sweep Line

If coordinates can be very large, allocating an array of size U may be impossible. Store only the coordinates at which something changes and process those coordinates in sorted order.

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

For m intervals, at most 2m distinct event coordinates are stored. Expected O(m log m) time and O(m) space. Use a sorted `map` in C++ or sort a vector of events. Aggregate changes at the same coordinate before checking active intervals; this handles simultaneous starts and ends according to half-open semantics.

This technique is useful for meeting schedules, booking overlaps, population changes, and event timelines. For inclusive integer intervals, place the stop marker at `end + 1` instead (when representable). For continuous closed intervals, equal-coordinate event ordering needs special handling; do not blindly add 1.

### 15.3 Pattern C — 2D Difference Array (Rectangle Updates)

Suppose we have a matrix and must add a value to every cell within many rectangular regions. Updating each cell independently is expensive.

Use a padded 2D difference matrix D of size `(rows + 1) × (cols + 1)`. For an inclusive rectangle `(r1,c1)` to `(r2,c2)` and value v:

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

A 2D prefix sum propagates the top-left addition to all cells below and to its right. The negative markers cancel the effect past the right and bottom edges. A cell beyond both edges would receive `v - v - v = -v`. The bottom-right marker adds one `v` there so the net change is zero.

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

For a non-empty R × C matrix and m updates: O(1) recording time per rectangle, O(RC + m) total time, O(RC) auxiliary space. See LC 2536, Increment Submatrices by One. The templates assume a rectangular matrix and valid inclusive bounds.

### 15.4 Pattern D — Difference Array + Binary Search on the Answer

Sometimes the task asks for the minimum number of operations needed to satisfy a condition. If applying more operations can never turn a feasible answer into an infeasible one, binary search can find the first feasible prefix of operations.

Example (LC 3356-style): each query `[L,R,v]` provides up to v units of independent decrement capacity to each element in its range. Find the minimum number of queries needed so every element can be reduced to zero.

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

Time O((n+m) log(m+2)), space O(n). The binary-search predicate relies on non-negative capacities and independently selectable decrements; it does not apply to arbitrary signed updates or mandatory exact decrements. LC 3356 also admits a more specialized linear-time solution; this example teaches the general difference-array + binary-search pattern.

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

Both techniques avoid unnecessary repeated work, but they optimize different operations.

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

### 16.1 The inverse relationship

Using the size-n inclusive convention:

```text
A = [2,4,1,7,3]
P = [2,6,7,14,17]
D = [2,2,-3,6,-4]

Difference(P) = A
Prefix(D)     = A
```

Mathematically, cumulative sum and adjacent differences are discrete counterparts of integration and differentiation. You do not need calculus to understand or implement them.

### 16.2 Combine Difference Array with Prefix Sum

If you receive a batch of updates followed by a batch of range sum queries, combine the two techniques:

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

For n elements, m updates, and q subsequent queries, total time O(n + m + q), auxiliary space O(n) excluding stored inputs and outputs.

```javascript
const finalArray = applyRangeUpdates([2,4,1,7,3], [[1,3,2]]);
// finalArray = [2,6,3,9,3]
const finalPrefix = buildPaddedPrefix(finalArray);
console.log(rangeSumPadded(finalPrefix, 1, 3)); // 18
```

This works when all updates are completed before the queries, not when queries must observe arbitrary intermediate states.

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

The last update is negative, so its stop marker adds `1` at index `4`. That index is the sentinel and is outside the output.

</details>

## 17. Pattern recognition and limitations

### 17.1 Decision guide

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

Fixed-size sliding windows still work with negative numbers when maintaining sums. The limitation is specifically the common variable-size sum-based shrinking strategy, which assumes a useful monotonic relationship (often from non-negative numbers).

### 17.3 When plain Prefix Sum is not sufficient

Changing one element of an array can affect every prefix value from that element onward. A materialized prefix array may require O(n) time for one point update.

Use a **Fenwick Tree (Binary Indexed Tree)** or a **Segment Tree** when updates and queries are interleaved:

| Workload | Suitable structure | Update | Query |
|---|---|---|---|
| Static range sums | Prefix sum | — | O(1) range sum |
| Batch range adds, final output | Difference array | O(1) recorded | O(n) reconstruction |
| Point updates, range sums | Fenwick tree | O(log n) | O(log n) |
| Range adds, point queries | Fenwick tree over differences | O(log n) | O(log n) |
| Range adds, range sums | Two Fenwick trees or lazy segment tree | O(log n) | O(log n) |
| Range min/max with suitable updates | Segment tree | Often O(log n) | O(log n) |

Plain difference arrays efficiently support additive updates, not arbitrary range assignments, min/max updates, or multiplication with zeros. Those operations may need different structures or specialized algorithms.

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

### Numeric limits

For example, n = 100,000 and each value = 100,000 gives a total of `10,000,000,000`, which exceeds the signed 32-bit maximum (`2,147,483,647`).

- C++: use `long long` for sums, differences, counts and intermediate arithmetic when necessary. Cast before subtracting two potentially large `int` values or multiplying large `int` values. Even `long long` has a limit; inspect the constraints.
- JavaScript: `Number` represents integers exactly only within the safe integer range (up to `Number.MAX_SAFE_INTEGER = 9007199254740991` in magnitude). Use `BigInt` consistently if the problem exceeds safe integer arithmetic. Do not mix `Number` and `BigInt` in arithmetic operations.
- The number of subarrays itself can be as large as n(n+1)/2, so counts can overflow even when individual array values are small.

### Debugging checklist

1. Write the original indices above the array.
2. Write the exact meaning and length of the prefix/difference representation.
3. Trace one normal case, a range starting at 0, a range ending at n−1, and a single-element range.
4. Check negative values, zeros, and overlapping updates.
5. Verify outputs against a small brute-force implementation.
6. Check data types and whether modifying the input is permitted.

---

# Part E — Examination and Interview Preparation

## 19. Exam-ready answers

### Q1. Define Prefix Sum. (2 marks)

A prefix sum is the cumulative sum of elements from the beginning of an array up to a given index. It allows range sum queries on a static array to be answered in constant time after linear-time preprocessing. For an inclusive prefix array, `P[i] = A[0] + A[1] + ... + A[i]`.

### Q2. Define Difference Array. (2 marks)

A difference array stores the difference between each array element and its preceding element, with the first element stored unchanged. It supports efficient additive range updates by modifying only the boundaries of a range. The original values can be reconstructed using a running prefix sum.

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

Prefix Sum precomputes cumulative values to optimize static range queries. Difference Array stores changes at boundaries to optimize batch additive range updates. Prefix Sum answers range sums in O(1) after O(n) preprocessing. Difference Array records an additive update in O(1) and reconstructs the array in O(n). They are inverse operations under a consistent indexing convention.

### Q6. Explain both techniques with proof, complexity and applications. (10 marks)

Suggested structure for a long-answer question:

1. Define both techniques.
2. Draw one indexed example for each technique.
3. Derive `P[R+1] - P[L]` using cancellation of unwanted elements.
4. Derive the two boundary updates using an inclusive range.
5. Write pseudocode for construction, query, update, and reconstruction.
6. Explain the telescoping-sum relationship and correctness.
7. Compare time and space complexities.
8. Mention applications and limitations (static queries, batch updates, dynamic structures).

## 20. Technical interview questions and answers

| Question | Interview-ready answer |
|---|---|
| What is a prefix sum? | A cumulative sum of elements from the start of an array to a position. |
| Why does a range sum take O(1)? | After preprocessing, subtract the prefix before L from the prefix through R. Only two reads and one subtraction are needed. |
| Why allocate n+1 cells? | An empty prefix with sum zero makes boundary handling uniform. For difference arrays the extra cell is a stop sentinel. |
| Does prefix sum work with negative numbers? | Yes. Its cancellation identity is valid regardless of signs. |
| Must we create a prefix array? | No. If only the current cumulative sum matters, one running variable is sufficient. |
| What is a suffix sum? | A cumulative sum from a position to the end, built from right to left. |
| How to calculate a right sum without a suffix array? | Subtract the appropriate prefix from the original total. Include or exclude the current element as required. |
| Why seed the frequency map with zero? | It represents the empty prefix and detects subarrays starting at index 0. |
| Why query a hash map before inserting? | To avoid matching the current prefix with itself when k=0. |
| Count vs longest subarray? | Count: frequencies. Longest: earliest index for each prefix sum. |
| Can ordinary sliding window solve exact-sum problems with negatives? | Not generally with a sum-based variable window; prefix sum + hash map is often appropriate. |
| Why subtract at R+1? | Because an inclusive range must still receive the update at R; cancellation begins at the next element. |
| How do overlapping updates work? | Boundary changes add together; the running sum combines their effects. |
| Can range updates be negative? | Yes. A negative update starts with a negative marker and ends with a positive cancellation. |
| Is difference-array range update really O(1)? | Recording the two markers is O(1); materializing all updated values is O(n). |
| Can you query a difference array before reconstruction? | A point value requires a prefix sum of differences; naive lookup can take O(n). A Fenwick tree can improve this. |
| Why do 2D prefix sums subtract the overlap? | Top and left rectangles both include the top-left overlap; subtract once to avoid double counting. |
| Can prefix sum answer arbitrary range minimum by subtraction? | No. Min/max do not have the inverse property needed for prefix cancellation. |
| What if updates and queries alternate? | Consider Fenwick trees or segment trees, depending on the required operations. |
| When do you use a sparse difference array? | When coordinate space is large but the number of boundaries is small. Sort event coordinates and sweep. |

### Interview explanation template

Use the following reasoning when asked to solve a relevant problem aloud:

1. State the brute-force approach and its complexity.
2. Identify repeated calculations or repeated range modifications.
3. Define your cumulative representation or boundary markers precisely.
4. Derive the formula, including the indexing convention.
5. Walk through a small example.
6. Cover edge cases and overflow.
7. State final time and auxiliary space complexity.

---

## 21. LeetCode Practice Roadmap

The following is a suggested progression, not an exhaustive list of all problems with these tags. Difficulty refers to the usual LeetCode labels; some problems support multiple approaches. Links are provided for practice; availability and current tags have not been live-verified. Some problems may require premium access.

### Level 1 — Fundamentals (start here)

| Status | Problem | Difficulty | Concept |
|---|---|---|---|
| [ ] | [1480. Running Sum of 1d Array](https://leetcode.com/problems/running-sum-of-1d-array/) | Easy | Construct cumulative sums |
| [ ] | [1732. Find the Highest Altitude](https://leetcode.com/problems/find-the-highest-altitude/) | Easy | Running sum + maximum |
| [ ] | [303. Range Sum Query - Immutable](https://leetcode.com/problems/range-sum-query-immutable/) | Easy | Padded prefix array |
| [ ] | [724. Find Pivot Index](https://leetcode.com/problems/find-pivot-index/) | Easy | Left/right sums |
| [ ] | [1991. Find the Middle Index in Array](https://leetcode.com/problems/find-the-middle-index-in-array/) | Easy | Equilibrium index |
| [ ] | [2574. Left and Right Sum Differences](https://leetcode.com/problems/left-and-right-sum-differences/) | Easy | Prefix and suffix |
| [ ] | [1588. Sum of All Odd Length Subarrays](https://leetcode.com/problems/sum-of-all-odd-length-subarrays/) | Easy | Subarray sums; contribution counting alternative |
| [ ] | [1422. Maximum Score After Splitting a String](https://leetcode.com/problems/maximum-score-after-splitting-a-string/) | Easy | Prefix counts |
| [ ] | [1413. Minimum Value to Get Positive Step by Step Sum](https://leetcode.com/problems/minimum-value-to-get-positive-step-by-step-sum/) | Easy | Minimum running sum |

### Level 2 — Core medium questions

| Status | Problem | Difficulty | Concept |
|---|---|---|---|
| [ ] | [2256. Minimum Average Difference](https://leetcode.com/problems/minimum-average-difference/) | Medium | Running prefix and suffix averages |
| [ ] | [2270. Number of Ways to Split Array](https://leetcode.com/problems/number-of-ways-to-split-array/) | Medium | Compare split sums |
| [ ] | [238. Product of Array Except Self](https://leetcode.com/problems/product-of-array-except-self/) | Medium | Related prefix/suffix product technique |
| [ ] | [1310. XOR Queries of a Subarray](https://leetcode.com/problems/xor-queries-of-a-subarray/) | Medium | Prefix XOR |
| [ ] | [560. Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/) | Medium | Prefix sum + frequency map |
| [ ] | [525. Contiguous Array](https://leetcode.com/problems/contiguous-array/) | Medium | Transform values; earliest prefix index |
| [ ] | [974. Subarray Sums Divisible by K](https://leetcode.com/problems/subarray-sums-divisible-by-k/) | Medium | Prefix remainder frequency |
| [ ] | [523. Continuous Subarray Sum](https://leetcode.com/problems/continuous-subarray-sum/) | Medium | Remainder + earliest index |
| [ ] | [1248. Count Number of Nice Subarrays](https://leetcode.com/problems/count-number-of-nice-subarrays/) | Medium | Transform to 0/1, count exact sum |
| [ ] | [930. Binary Subarrays With Sum](https://leetcode.com/problems/binary-subarrays-with-sum/) | Medium | Prefix counts; sliding window alternative |
| [ ] | [304. Range Sum Query 2D - Immutable](https://leetcode.com/problems/range-sum-query-2d-immutable/) | Medium | 2D prefix sum |
| [ ] | [1314. Matrix Block Sum](https://leetcode.com/problems/matrix-block-sum/) | Medium | 2D rectangle queries |
| [ ] | [2438. Range Product Queries of Powers](https://leetcode.com/problems/range-product-queries-of-powers/) | Medium | Prefix sums of exponents; modular exponentiation |

### Level 3 — Difference array questions

| Status | Problem | Difficulty | Concept |
|---|---|---|---|
| [ ] | [1854. Maximum Population Year](https://leetcode.com/problems/maximum-population-year/) | Easy | Interval event counts |
| [ ] | [1893. Check if All the Integers in a Range Are Covered](https://leetcode.com/problems/check-if-all-the-integers-in-a-range-are-covered/) | Easy | Coverage counts |
| [ ] | [370. Range Addition](https://leetcode.com/problems/range-addition/) | Medium | Classic range update template (Premium) |
| [ ] | [1109. Corporate Flight Bookings](https://leetcode.com/problems/corporate-flight-bookings/) | Medium | 1-indexed range updates |
| [ ] | [1094. Car Pooling](https://leetcode.com/problems/car-pooling/) | Medium | Half-open intervals, capacity |
| [ ] | [2381. Shifting Letters II](https://leetcode.com/problems/shifting-letters-ii/) | Medium | Difference array + modulo |
| [ ] | [2536. Increment Submatrices by One](https://leetcode.com/problems/increment-submatrices-by-one/) | Medium | 2D difference array |
| [ ] | [3355. Zero Array Transformation I](https://leetcode.com/problems/zero-array-transformation-i/) | Medium | Range decrement capacity |
| [ ] | [3356. Zero Array Transformation II](https://leetcode.com/problems/zero-array-transformation-ii/) | Medium | Difference array + feasibility search |

### Level 4 — Advanced and combined patterns

| Status | Problem | Difficulty | Concept |
|---|---|---|---|
| [ ] | [1093. Statistics from a Large Sample](https://leetcode.com/problems/statistics-from-a-large-sample/) | Medium | Cumulative frequencies |
| [ ] | [307. Range Sum Query - Mutable](https://leetcode.com/problems/range-sum-query-mutable/) | Medium | Fenwick/segment tree extension |
| [ ] | [862. Shortest Subarray with Sum at Least K](https://leetcode.com/problems/shortest-subarray-with-sum-at-least-k/) | Hard | Prefix sum + monotonic deque |
| [ ] | [1074. Number of Submatrices That Sum to Target](https://leetcode.com/problems/number-of-submatrices-that-sum-to-target/) | Hard | Matrix compression + hash map |
| [ ] | [327. Count of Range Sum](https://leetcode.com/problems/count-of-range-sum/) | Hard | Prefix sums + merge sort / ordered structures |
| [ ] | [731. My Calendar II](https://leetcode.com/problems/my-calendar-ii/) | Medium | Sparse difference events; dynamic overlap |
| [ ] | [732. My Calendar III](https://leetcode.com/problems/my-calendar-iii/) | Hard | Sweep line or dynamic segment tree |
| [ ] | [995. Minimum Number of K Consecutive Bit Flips](https://leetcode.com/problems/minimum-number-of-k-consecutive-bit-flips/) | Hard | Greedy + range flip parity / difference events |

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
- [ ] I understand modulo normalization and prefix XOR.
- [ ] I can construct and reconstruct an original difference array.
- [ ] I can explain why a range update stops at R+1.
- [ ] I can handle overlapping, negative, and full-array updates.
- [ ] I can distinguish inclusive and half-open interval updates.
- [ ] I can derive all four terms in 2D prefix queries and rectangle updates.
- [ ] I know when a Fenwick tree or segment tree is more suitable.
- [ ] I can explain correctness and complexity in an interview or exam.

---

**Final takeaway:** Prefix Sum stores accumulated information to answer repeated range queries efficiently. Difference Array stores changes at the boundaries to apply repeated range additions efficiently. The running prefix sum of a difference array reconstructs the actual values. Master the meaning of each index and the cancellation idea, and the formulas become easy to derive.
