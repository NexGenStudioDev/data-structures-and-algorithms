# Intuition

## 1. Understanding the Problem

In this problem, we have a character named Koko who loves eating bananas.

There are several piles of bananas, and the guards responsible for protecting these bananas have temporarily gone away. They will return after `h` hours.

During their absence, Koko wants to finish eating all the bananas.

We are given an array `piles`, where each element represents the number of bananas in a particular pile.

### Example

```javascript
piles = [3, 6, 7, 11]
h = 8
```

![Banana Piles](https://assets.leetcode.com/users/images/13f8b7d2-82dd-435e-85dd-04cb72b1e40d_1797091808.0863426.png)

Here:

- Total number of piles = 4
- Total number of bananas = 27
- Available hours = 8
- Eating speed = Unknown

Koko can decide her eating speed, represented by `k`, which means the maximum number of bananas she can eat per hour.

### Important Rules

1. Koko can select only one pile during each hour.
2. She can eat a maximum of `k` bananas from that pile.
3. If the pile contains fewer than `k` bananas, she finishes that pile.
4. She cannot start eating from another pile during the same hour.
5. She can finish eating earlier than the given deadline.

Koko likes to eat slowly, but she also wants to finish all the bananas before the guards return.

Therefore, our objective is to find the **minimum positive integer eating speed `k` that allows Koko to finish all the bananas within `h` hours.**

### Important Variables

| Variable | Meaning |
|----------|---------|
| `piles` | Array containing banana piles |
| `piles[i]` | Number of bananas in the current pile |
| `n` | Total number of piles |
| `h` | Available hours |
| `k` | Eating speed in bananas per hour |
| `M` | Maximum pile size |

We already know `piles` and `h`.

Our task is to determine `k`.

---


## 2. Developing the Initial Thought Process

Before thinking about brute force or binary search, let's try to answer a simple question:

> If we already know Koko's eating speed, how can we calculate the time required to finish all the bananas?

Once we understand this calculation, finding the minimum eating speed becomes much easier.

---

## 3. Calculating the Time Required for One Pile

Suppose a pile contains seven bananas, and Koko decides to eat two bananas per hour.

```javascript
pile = 7
k = 2
```

![Hourly Eating Process](https://assets.leetcode.com/users/images/76a792aa-e3ea-4485-8647-b1864072cc7e_1797093753.2092354.png)

| Hour | Bananas Eaten | Remaining Bananas |
|------|---------------|-------------------|
| Initially | 0 | 7 |
| Hour 1 | 2 | 5 |
| Hour 2 | 2 | 3 |
| Hour 3 | 2 | 1 |
| Hour 4 | 1 | 0 |

If we perform normal division:

```text
7 / 2 = 3.5
```

However, after three hours, one banana is still remaining.

Koko requires another hour to finish that banana.

Therefore:

```text
Normal division       = 3.5

Actual required hours = 4
```

We need to round the result upward.

This mathematical operation is called the **ceiling operation**.

---

## 4. Understanding Math.ceil()

![Ceiling Formula](https://assets.leetcode.com/users/images/27369fbf-ae6b-41ea-959d-1f14cb8b79b9_1797093849.5696805.png)

The `Math.ceil()` function rounds a number upward to the smallest integer greater than or equal to it.

### Mathematical Formula

$$
\text{Required Hours} =
\left\lceil \frac{piles[i]}{k} \right\rceil
$$

In JavaScript:

```javascript
Math.ceil(piles[i] / k)
```

### Examples

```javascript
Math.ceil(7 / 2)  // 4

Math.ceil(6 / 2)  // 3

Math.ceil(7 / 3)  // 3

Math.ceil(3 / 10) // 1
```

### Why Not Math.floor() or Math.round()?

| Division | Math.floor() | Math.round() | Math.ceil() |
|----------|--------------|--------------|-------------|
| 6 / 2 = 3 | 3 | 3 | 3 |
| 7 / 2 = 3.5 | 3 | 4 | 4 |
| 7 / 3 = 2.33 | 2 | 2 | 3 |
| 11 / 5 = 2.2 | 2 | 2 | 3 |
| 3 / 10 = 0.3 | 0 | 0 | 1 |

Consider:

```javascript
pile = 7
k = 3
```

Koko eats the bananas as follows:

```text
Hour 1 → Eat 3 bananas

Hour 2 → Eat 3 bananas

Hour 3 → Eat 1 banana
```

The actual required time is three hours.

However:

```javascript
Math.floor(7 / 3) // 2

Math.round(7 / 3) // 2

Math.ceil(7 / 3)  // 3
```

Both `Math.floor()` and `Math.round()` can underestimate the required hours.

Therefore, we use `Math.ceil()`.

> Remember: Even if only one banana remains in a pile, Koko requires another hour to finish it.

---

## 5. Calculating the Total Required Hours


![54f9b6b3-bdad-4b67-ac9b-0c4830bbd88e.png](https://assets.leetcode.com/users/images/cae89aca-d7e7-490b-9c0c-a395f3aecb4c_1797096161.9564652.png)


Now that we understand how to calculate the required time for one pile, we can calculate the total required time for all the piles.

Consider:

```javascript
piles = [3, 6, 7, 11]
h = 8
k = 2
```

Suppose Koko eats two bananas per hour.

| Pile | Bananas | Calculation | Required Hours |
|------|---------|-------------|----------------|
| 1 | 3 | ceil(3 / 2) | 2 |
| 2 | 6 | ceil(6 / 2) | 3 |
| 3 | 7 | ceil(7 / 2) | 4 |
| 4 | 11 | ceil(11 / 2) | 6 |
| **Total** | **27** | | **15** |

### Visual Representation

![Screenshot_20261212_223937.png](https://assets.leetcode.com/users/images/1db2ef21-e96a-4869-8dc3-2974b96785ba_1797095459.7394974.png)



### General Mathematical Formula

$$
T(k) =
\sum_{i=0}^{n-1}
\left\lceil \frac{piles[i]}{k} \right\rceil
$$

Where:

- `T(k)` = Total required hours at eating speed `k`.
- `n` = Total number of piles.
- `piles[i]` = Number of bananas in the current pile.
- `k` = Eating speed.

The summation symbol means that we calculate the required hours for each pile and add them together.

For our example:

$$
T(2) =
\left\lceil \frac{3}{2} \right\rceil +
\left\lceil \frac{6}{2} \right\rceil +
\left\lceil \frac{7}{2} \right\rceil +
\left\lceil \frac{11}{2} \right\rceil
$$

$$
T(2) = 2 + 3 + 4 + 6 = 15
$$

However:

```text
Required hours  = 15

Available hours = 8

15 > 8
```

Therefore, an eating speed of two bananas per hour is not sufficient.

Koko must increase her eating speed.

---

## 6. How Do We Know Whether an Eating Speed Is Valid?

An eating speed is valid if Koko can finish all the bananas within the available hours.


Mathematically:

$$
T(k) \leq h
$$

In JavaScript:

```javascript
result <= h
```

![Screenshot_20261212_222339.png](https://assets.leetcode.com/users/images/bf3ac45f-0614-4523-b1f2-12172457a587_1797094963.3404834.png)

There are three possible situations:

| Condition | Meaning | Valid? |
|-----------|---------|--------|
| result < h | Finishes before the deadline | Yes |
| result === h | Finishes exactly on time | Yes |
| result > h | Exceeds the deadline | No |

For example:

```text
h = 8

Required hours = 6  → Valid

Required hours = 8  → Valid

Required hours = 10 → Invalid
```

We use `<=` instead of `===` because Koko is allowed to finish earlier than the deadline.

However, finding any valid speed is not enough.

We need to find the **minimum valid eating speed**.

---

## 7. Why Can't We Simply Divide Total Bananas by h?

Initially, we might think that the answer can be calculated using:

```javascript
Math.ceil(totalBananas / h)
```

However, this does not always give the correct answer.

### Example

```javascript
piles = [3, 3]
h = 3
```

```text
Total bananas = 6

Available hours = 3

6 / 3 = 2
```

We might assume that the minimum eating speed is two.

Let's verify it.

| Hour | Bananas Eaten | Remaining Piles |
|------|---------------|-----------------|
| Initially | 0 | [3, 3] |
| 1 | 2 | [1, 3] |
| 2 | 1 | [0, 3] |
| 3 | 2 | [0, 1] |
| 4 | 1 | [0, 0] |

Koko requires four hours instead of three.

Why?

Because Koko cannot use the remaining eating capacity of one pile to eat bananas from another pile during the same hour.

### Incorrect Calculation

```text
ceil((3 + 3) / 2)

= 3 hours
```

### Correct Calculation

```text
ceil(3 / 2) + ceil(3 / 2)

= 2 + 2

= 4 hours
```

Therefore, we must calculate the required eating time for every pile individually.

Dividing the total bananas by `h` provides a lower bound on the answer, but not necessarily the correct answer.

---

# Approach 1 — Brute Force

## 1. Initial Thought Process

At this point, we know:

- How to calculate the required hours for one pile.
- How to calculate the total required hours.
- How to check whether an eating speed is valid.

But we still do not know the minimum eating speed.

The simplest idea is to check every possible eating speed one by one.

However, before checking different speeds, we need to determine the range of possible answers.

---

## 2. Finding the Range of Possible Answers

![banana.png](https://assets.leetcode.com/users/images/bda2b004-790e-4f09-88a2-a7e957c8c73b_1797096399.870215.png)


### Minimum Possible Eating Speed



Koko must eat at least one banana per hour.

Therefore:

```javascript
let Left = 1;
```

An eating speed of zero is invalid because Koko would never finish eating the bananas.

```text
Minimum possible speed = 1
```

### Maximum Eating Speed We Need to Consider

Consider:

```javascript
piles = [3, 6, 7, 11]
```

The largest pile contains 11 bananas.

We can find this value using:

```javascript
let max = Math.max(...piles);
```

The spread operator expands the array elements into individual arguments.

```javascript
Math.max(...piles)

// Equivalent to:

Math.max(3, 6, 7, 11)

// Output: 11
```

Suppose Koko eats 11 bananas per hour.

| Pile | Bananas | Required Hours |
|------|---------|----------------|
| 1 | 3 | 1 |
| 2 | 6 | 1 |
| 3 | 7 | 1 |
| 4 | 11 | 1 |
| **Total** | | **4** |

Koko finishes every pile in exactly one hour.

What happens if we increase the speed further?

```text
k = 11   → 4 hours

k = 50   → 4 hours

k = 100  → 4 hours

k = 1000 → 4 hours
```

The required hours do not decrease because Koko can eat from only one pile per hour.

The problem also guarantees:

```text
h >= piles.length
```

Therefore, the maximum pile size is always a valid eating speed.

### Final Search Space

$$
1 \leq k \leq \max(piles)
$$

```text
Minimum = 1

Maximum = 11
```


![Screenshot_20261212_222444.png](https://assets.leetcode.com/users/images/6e45e6ae-50f7-44c4-9eea-ec90b6eb24a8_1797095088.8922503.png)




Our answer must exist somewhere within this range.

---

## 3. Brute Force Algorithm

1. Find the maximum pile size.
2. Start with eating speed `k = 1`.
3. Calculate the total required hours.
4. If the required hours are less than or equal to `h`, return `k`.
5. Otherwise, increase the eating speed and repeat.

Since we check eating speeds in increasing order, the first valid speed will automatically be the minimum valid speed.

---

## 4. Brute Force Dry Run

### Input

```javascript
piles = [3, 6, 7, 11]
h = 8
```

### Attempt 1: k = 1

```text
Required hours:

ceil(3 / 1)  = 3

ceil(6 / 1)  = 6

ceil(7 / 1)  = 7

ceil(11 / 1) = 11

Total = 3 + 6 + 7 + 11

      = 27 hours
```

```text
27 > 8 → Invalid
```

Increase the eating speed.

### Attempt 2: k = 2

```text
Required hours:

2 + 3 + 4 + 6 = 15
```

```text
15 > 8 → Invalid
```

Increase the eating speed.

### Attempt 3: k = 3

```text
Required hours:

1 + 2 + 3 + 4 = 10
```

```text
10 > 8 → Invalid
```

Increase the eating speed.

### Attempt 4: k = 4

```text
Required hours:

1 + 2 + 2 + 3 = 8
```

```text
8 <= 8 → Valid
```

We have found the first valid eating speed.

### Complete Dry Run Table

| Eating Speed | Hours Per Pile | Total Hours | Valid? |
|--------------|----------------|-------------|--------|
| 1 | 3 + 6 + 7 + 11 | 27 | No |
| 2 | 2 + 3 + 4 + 6 | 15 | No |
| 3 | 1 + 2 + 3 + 4 | 10 | No |
| 4 | 1 + 2 + 2 + 3 | 8 | Yes |

### Visual Representation

```text
k = 1 → 27 hours → Invalid
          ↓
k = 2 → 15 hours → Invalid
          ↓
k = 3 → 10 hours → Invalid
          ↓
k = 4 →  8 hours → Valid
          ↓
       Return 4
```

### Output

```javascript
4
```

---

## 5. Brute Force Code

```javascript
/**
 * @param {number[]} piles
 * @param {number} h
 * @return {number}
 */

var minEatingSpeed = function (piles, h) {

    let max = Math.max(...piles);

    for (let k = 1; k <= max; k++) {

        let ans = 0;

        for (let i = 0; i < piles.length; i++) {

            ans += Math.ceil(piles[i] / k);

        }

        if (ans <= h) {

            return k;

        }
    }

};
```

### Understanding the Code

The outer loop checks every possible eating speed.

```javascript
for (let k = 1; k <= max; k++)
```

For every eating speed, we initialize the total required hours to zero.

```javascript
let ans = 0;
```

The inner loop calculates the required hours for every pile.

```javascript
for (let i = 0; i < piles.length; i++)
```

We add the required hours to `ans`.

```javascript
ans += Math.ceil(piles[i] / k);
```

Finally, if the current eating speed satisfies the deadline, we return it.

```javascript
if (ans <= h) {

    return k;

}
```

---

## 6. Brute Force Complexity

Let:

- `n` = Total number of piles.
- `M` = Maximum pile size.

### Time Complexity

$$
O(n \times M)
$$

The outer loop checks up to `M` eating speeds.

For every eating speed, the inner loop visits all `n` piles.

```text
Outer loop → O(M)

Inner loop → O(n)

Total      → O(n × M)
```

### Space Complexity

The core algorithm uses only a constant number of variables.

$$
O(1)
$$

However, `Math.max(...piles)` can require O(n) temporary argument storage.

Therefore, the auxiliary space including spread arguments is O(n).

---

# Why Do We Need to Optimize Brute Force?

Before selecting an algorithm, we should always examine the given constraints.

```text
1 <= piles.length <= 10^4

piles.length <= h <= 10^9

1 <= piles[i] <= 10^9
```

| Constraint | Maximum Value |
|------------|---------------|
| Number of piles | 10,000 |
| Maximum pile size | 1,000,000,000 |
| Available hours | 1,000,000,000 |

In the worst-case scenario, we may need to check one billion possible eating speeds.

For every eating speed, we traverse up to 10,000 piles.

$$
10^9 \times 10^4 = 10^{13}
$$

```text
10,000,000,000,000 calculations

= 10 trillion calculations
```

This can result in a **Time Limit Exceeded (TLE)** error.

### Where Is the Actual Problem?

```text
Outer Loop:

Checking every possible eating speed.

Up to 1,000,000,000 iterations.

                ↓

Inner Loop:

Calculating hours for every pile.

Up to 10,000 iterations.
```

Traversing the array once is not the actual problem.

The actual problem is repeating that traversal for every possible eating speed.

Therefore, we need to optimize the outer search process.

### Think About It

Instead of checking every possible eating speed individually, can we eliminate many eating speeds at once?

Can we reduce the search space by half during every iteration?

This question leads us to **Binary Search**.

---

# Approach 2 — Optimized Binary Search

## 1. Discovering the Important Pattern

Consider the same example:

```javascript
piles = [3, 6, 7, 11]
h = 8
```

Let's calculate the required hours for every possible eating speed.

| Eating Speed (k) | Required Hours | Valid? |
|------------------|----------------|--------|
| 1 | 27 | False |
| 2 | 15 | False |
| 3 | 10 | False |
| **4** | **8** | **True** |
| 5 | 8 | True |
| 6 | 6 | True |
| 7 | 5 | True |
| 8 | 5 | True |
| 9 | 5 | True |
| 10 | 5 | True |
| 11 | 4 | True |

Observe what happens when we increase the eating speed.

```text
Eating Speed:

  1    2    3    4    5    6    7    8    9   10   11

Required Hours:

 27   15   10    8    8    6    5    5    5    5    4
```

As eating speed increases, the required eating time decreases or remains the same.

It never increases.

```text
Eating Speed Increases
          ↓
Required Hours Decrease
or Remain the Same
```

This property is known as **Monotonicity**.

---

## 2. What Is Monotonicity?

Monotonicity means that a value consistently moves in one direction or remains unchanged.

In our problem, the required hours are monotonically non-increasing.

Mathematically:

If:

$$
k_1 < k_2
$$

Then:

$$
T(k_1) \geq T(k_2)
$$

For example:

```text
k = 2 → 15 hours

k = 3 → 10 hours

k = 4 → 8 hours

k = 5 → 8 hours

k = 6 → 6 hours
```

Notice that increasing the speed from four to five does not reduce the required hours.

Both require eight hours.

However, increasing the speed never increases the required hours.

This is the important property that allows us to use binary search.

---

## 3. Converting the Problem Into True and False

Instead of focusing on the actual required hours, we can represent every possible eating speed as either valid or invalid.

```text
Eating Speed:

  1   2   3   4   5   6   7   8   9   10   11

Validity:

  F   F   F   T   T   T   T   T   T    T    T
              ↑
          First True
          Answer = 4
```

Here:

```text
False = Invalid eating speed

True  = Valid eating speed
```

All invalid speeds appear before all valid speeds.

```text
[False, False, False, True, True, True, True]

                       ↑
                Minimum Valid Speed
```

Our objective is now equivalent to finding the first `True` value.

This technique is called **Binary Search on Answer**.

---

## 4. How Can We Eliminate Half of the Search Space?

There are two possible situations.

### Case 1: The Current Eating Speed Is Valid

Suppose:

```text
k = 6

Required hours = 6

Available hours = 8
```

Since:

```text
6 <= 8 → Valid
```

Every speed greater than six will also be valid.

```text
[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]
                ↑
              Valid
```

But we are not searching for just any valid speed.

We want the smallest valid eating speed.

Therefore:

```javascript
ans = mid;

Right = mid - 1;
```

### Remaining Search Space

```text
Stored Answer = 6

[1, 2, 3, 4, 5]

 ↑           ↑
Left        Right
```

We can safely ignore speeds greater than six because they cannot be smaller than our current valid answer.

---

### Case 2: The Current Eating Speed Is Invalid

Suppose:

```text
k = 3

Required hours = 10

Available hours = 8
```

Since:

```text
10 > 8 → Invalid
```

Every smaller speed will also be invalid.

```text
[1, 2, 3, 4, 5]
       ↑
     Invalid
```

Eating even more slowly cannot help Koko finish earlier.

Therefore, we eliminate speeds 1, 2 and 3.

```javascript
Left = mid + 1;
```

### Remaining Search Space

```text
[4, 5]

 ↑  ↑
 L  R
```

We continue searching for a higher eating speed.

### Important Observation

Instead of checking every possible eating speed individually, we can eliminate approximately half of the remaining search space in every iteration.

This is why binary search is much more efficient than brute force.

---

## 5. Traditional Binary Search vs Binary Search on Answer

| Traditional Binary Search | Binary Search on Answer |
|---------------------------|-------------------------|
| Searches for an element | Searches for an optimal answer |
| Usually requires a sorted array | Requires a monotonic search space |
| Compares elements with a target | Checks whether a candidate is valid |
| Returns an element or index | Returns a minimum or maximum valid value |

In this problem, we are not searching inside the original array.

```text
Original Array:

piles = [3, 6, 7, 11]

Search Space:

[1, 2, 3, 4, 5, ..., 11]
```

We are searching inside the range of possible answers.

Therefore, the original array does not need to be sorted.

---

# Approach — Step-by-Step Implementation

## Step 1: Create a Helper Function

First, we create a helper function named `EatingSpeed()`.

The responsibility of this function is to calculate the total required hours at a particular eating speed.

```javascript
var EatingSpeed = function (arr, k) {

    let ans = 0;

    for (let i = 0; i < arr.length; i++) {

        ans += Math.ceil(arr[i] / k);

    }

    return ans;

};
```

### Understanding the Parameters

| Variable | Purpose |
|----------|---------|
| arr | Array containing banana piles |
| k | Current eating speed |
| ans | Total required hours |

Initially:

```javascript
let ans = 0;
```

No pile has been processed, so the required hours are zero.

Next, we traverse every pile and calculate its required hours.

```javascript
ans += Math.ceil(arr[i] / k);
```

Finally, we return the total required hours.

### Helper Function Dry Run

```javascript
EatingSpeed([3, 6, 7, 11], 4)
```

| Iteration | arr[i] | Calculation | Previous ans | Updated ans |
|-----------|--------|-------------|--------------|-------------|
| Initially | — | — | — | 0 |
| i = 0 | 3 | ceil(3 / 4) = 1 | 0 | 1 |
| i = 1 | 6 | ceil(6 / 4) = 2 | 1 | 3 |
| i = 2 | 7 | ceil(7 / 4) = 2 | 3 | 5 |
| i = 3 | 11 | ceil(11 / 4) = 3 | 5 | 8 |

```text
Return Value = 8 hours
```

Remember that this function returns the required hours, not the eating speed.

---

## Step 2: Find the Maximum Pile Size

We find the maximum pile size using:

```javascript
let max = Math.max(...piles);
```

For our example:

```text
piles = [3, 6, 7, 11]

max = 11
```

This value becomes the upper boundary of the binary search.

We calculate it only once, before starting binary search.

---

## Step 3: Initialize Binary Search Variables

```javascript
let ans = 0;

let Left = 1;
let Right = max;
```

| Variable | Purpose |
|----------|---------|
| max | Maximum pile size |
| Left | Lower search boundary |
| Right | Upper search boundary |
| mid | Current eating speed |
| result | Required hours at current speed |
| ans | Best valid eating speed found so far |

Initially, `ans = 0` because we have not found any valid speed yet.

The problem guarantees that a valid speed exists.

### Important Difference Between Both ans Variables

We use a variable named `ans` in two different functions.

```text
EatingSpeed():

ans = Total required hours


minEatingSpeed():

ans = Minimum valid eating speed found so far
```

Both variables have different responsibilities and belong to different function scopes.

---

## Step 4: Calculate the Middle Eating Speed

We start the binary search:

```javascript
while (Left <= Right)
```

Inside the loop, we calculate the middle value.

```javascript
let mid = Math.floor((Left + Right) / 2);
```

For example:

```text
Left  = 1

Right = 11

mid = floor((1 + 11) / 2)

    = 6
```

The middle value represents the eating speed we are currently testing.

### Why Math.floor() Here?

The eating speed must be an integer.

For example:

```text
Left  = 4

Right = 5

mid = (4 + 5) / 2

    = 4.5
```

Using `Math.floor()` gives us:

```text
mid = 4
```

### Remember the Difference

| Function | Purpose |
|----------|---------|
| Math.max() | Find the maximum pile size |
| Math.floor() | Calculate an integer midpoint |
| Math.ceil() | Calculate required eating hours |

---

## Step 5: Calculate the Required Hours

We call our helper function:

```javascript
let result = EatingSpeed(piles, mid);
```

Suppose:

```text
mid = 6
```

The helper function calculates:

```text
ceil(3 / 6)  = 1

ceil(6 / 6)  = 1

ceil(7 / 6)  = 2

ceil(11 / 6) = 2
```

Therefore:

```text
result = 1 + 1 + 2 + 2

       = 6 hours
```

Now we compare the required hours with the available hours.

---

## Step 6: Handle Both Conditions

### Condition 1: Valid Eating Speed

```javascript
if (result <= h) {

    ans = mid;

    Right = mid - 1;

}
```

If the required hours are less than or equal to `h`, the current eating speed is valid.

We store it as a possible answer and search for a smaller valid speed.

### Condition 2: Invalid Eating Speed

```javascript
else {

    Left = mid + 1;

}
```

If the required hours exceed `h`, the current eating speed is too slow.

Therefore, we search for a higher eating speed.

### Decision Flowchart

```text
                 Calculate mid
                       |
                       v
            EatingSpeed(piles, mid)
                       |
                       v
                 result <= h?
                 /          \
               Yes           No
                |             |
                v             v
             ans = mid    Left = mid + 1
                |
                v
          Right = mid - 1
                |             |
                +------+------+
                       |
                       v
             Repeat Binary Search
```

---

## Step 7: Return the Final Answer

We continue binary search while:

```javascript
Left <= Right
```

When:

```text
Left > Right
```

There are no remaining eating speeds to check.

The variable `ans` contains the minimum valid eating speed.

```javascript
return ans;
```

---

# Complete Dry Run — Optimized Approach

## Input

```javascript
piles = [3, 6, 7, 11]
h = 8
```

### Initialization

```text
max   = 11

Left  = 1

Right = 11

ans   = 0
```

---

## Iteration 1

### Calculate Mid

```text
Left  = 1

Right = 11

mid = floor((1 + 11) / 2)

    = 6
```

### Search Space

```text
[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]

 L              M                R
```

### Calculate Required Hours

```javascript
EatingSpeed(piles, 6)
```

| Pile | Calculation | Hours |
|------|-------------|-------|
| 3 | ceil(3 / 6) | 1 |
| 6 | ceil(6 / 6) | 1 |
| 7 | ceil(7 / 6) | 2 |
| 11 | ceil(11 / 6) | 2 |

```text
result = 1 + 1 + 2 + 2

       = 6
```

### Check Condition

```text
6 <= 8 → True
```

The current eating speed is valid.

Store the answer and search toward the left.

```javascript
ans = 6;

Right = 6 - 1;
```

### Updated Variables

```text
Left  = 1

Right = 5

ans   = 6
```

Remaining search space:

```text
[1, 2, 3, 4, 5]
```

---

## Iteration 2

### Calculate Mid

```text
Left  = 1

Right = 5

mid = floor((1 + 5) / 2)

    = 3
```

### Search Space

```text
[1, 2, 3, 4, 5]

 L     M     R
```

### Calculate Required Hours

```javascript
EatingSpeed(piles, 3)
```

| Pile | Calculation | Hours |
|------|-------------|-------|
| 3 | ceil(3 / 3) | 1 |
| 6 | ceil(6 / 3) | 2 |
| 7 | ceil(7 / 3) | 3 |
| 11 | ceil(11 / 3) | 4 |

```text
result = 1 + 2 + 3 + 4

       = 10
```

### Check Condition

```text
10 <= 8 → False
```

The current eating speed is invalid.

Search for a higher eating speed.

```javascript
Left = 3 + 1;
```

### Updated Variables

```text
Left  = 4

Right = 5

ans   = 6
```

Remaining search space:

```text
[4, 5]
```

The previous valid answer remains stored in `ans`.

---

## Iteration 3

### Calculate Mid

```text
Left  = 4

Right = 5

mid = floor((4 + 5) / 2)

    = 4
```

### Search Space

```text
[4, 5]

 L  R
 M
```

### Calculate Required Hours

```javascript
EatingSpeed(piles, 4)
```

| Pile | Calculation | Hours |
|------|-------------|-------|
| 3 | ceil(3 / 4) | 1 |
| 6 | ceil(6 / 4) | 2 |
| 7 | ceil(7 / 4) | 2 |
| 11 | ceil(11 / 4) | 3 |

```text
result = 1 + 2 + 2 + 3

       = 8
```

### Check Condition

```text
8 <= 8 → True
```

The current eating speed is valid.

Update:

```javascript
ans = 4;

Right = 4 - 1;
```

### Updated Variables

```text
Left  = 4

Right = 3

ans   = 4
```

Now:

```text
Left > Right

4 > 3
```

The binary search terminates.

---

## Complete Iteration Table

| Iteration | Left | Right | Mid | Required Hours | Valid? | ans | Next Range |
|-----------|------|-------|-----|----------------|--------|-----|------------|
| 1 | 1 | 11 | 6 | 6 | Yes | 6 | [1, 5] |
| 2 | 1 | 5 | 3 | 10 | No | 6 | [4, 5] |
| 3 | 4 | 5 | 4 | 8 | Yes | 4 | Empty |

### Complete Search Visualization

```text
[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]
                |
                v
             mid = 6
               Valid
             ans = 6
                |
                v
         [1, 2, 3, 4, 5]
                |
                v
             mid = 3
              Invalid
                |
                v
             [4, 5]
                |
                v
             mid = 4
               Valid
             ans = 4
                |
                v
         Search Space Empty
                |
                v
             Return 4
```

### Final Output

```javascript
4
```

### Why Is 4 the Minimum Answer?

At an eating speed of three, Koko requires 10 hours.

At an eating speed of four, Koko requires eight hours.

```text
k = 3 → Invalid

k = 4 → Valid
```

Since every smaller eating speed is also invalid, four is the minimum valid eating speed.

---

# Why This Approach Works

The validity of possible eating speeds follows a monotonic pattern.

There are two important properties:

1. If an eating speed is valid, every greater eating speed is also valid.
2. If an eating speed is invalid, every smaller eating speed is also invalid.

Whenever we find a valid speed, we store it and search for a smaller valid speed.

Whenever we find an invalid speed, we eliminate it along with every smaller speed.

Throughout the binary search, the minimum valid eating speed is either inside the remaining search space or already stored in `ans`.

The search space decreases during every iteration.

Eventually, the search space becomes empty, and `ans` contains the minimum valid eating speed.

Therefore, the algorithm is correct.

---

# Complexity

Let:

- `n` = Total number of banana piles.
- `M` = Maximum pile size.

## Time Complexity

$$
O(n \times \log M)
$$

### Finding the Maximum Pile Size

```javascript
let max = Math.max(...piles);
```

JavaScript needs to examine the array elements to determine the maximum value.

$$
O(n)
$$

### EatingSpeed Function

The helper function traverses all the banana piles.

$$
O(n)
$$

### Binary Search

The search space contains possible eating speeds from 1 to M.

Binary search eliminates approximately half of the search space during every iteration.

Therefore, the number of iterations is:

$$
O(\log M)
$$

Since each binary search iteration calls the `EatingSpeed()` function:

$$
O(n) + O(n \times \log M)
$$

Overall time complexity:

$$
\boxed{O(n \log M)}
$$

More precisely, including the case where M = 1:

$$
O(n \log(M+1))
$$

---

## Space Complexity

The core algorithm uses only a constant number of additional variables.

```text
max
ans
Left
Right
mid
result
i
```

We do not explicitly create additional arrays, hash maps, sets or recursive calls.

Therefore, the core algorithm requires:

$$
O(1)
$$

However, our implementation uses:

```javascript
Math.max(...piles)
```

The spread operator passes array elements as individual function arguments, which can require O(n) temporary storage.

Therefore:

- Core algorithm auxiliary space: O(1).
- Including temporary spread arguments: O(n).

---

## Brute Force vs Binary Search

| Property | Brute Force | Binary Search |
|----------|-------------|---------------|
| Search method | Linear search | Binary search |
| Time complexity | O(n × M) | O(n log M) |
| Core auxiliary space | O(1) | O(1) |
| Space including spread | O(n) | O(n) |
| Maximum speed checks | 1 billion | 30 |
| Worst-case pile calculations | 10 trillion | Approximately 300,000 |
| Requires sorted input | No | No |
| Suitable for large inputs | No | Yes |

### Performance Comparison

Brute Force:

$$
10^4 \times 10^9 = 10^{13}
$$

```text
10,000,000,000,000 calculations
```

Binary Search:

$$
10^4 \times \log_2(10^9)
$$

```text
10,000 × 30

≈ 300,000 calculations
```

Binary search significantly reduces the number of possible eating speeds that need to be checked.

---

# Code

```javascript
/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */

var EatingSpeed = function (arr, k) {

    let ans = 0;

    for (let i = 0; i < arr.length; i++) {

        ans += Math.ceil(arr[i] / k);

    }

    return ans;

};


/**
 * @param {number[]} piles
 * @param {number} h
 * @return {number}
 */

var minEatingSpeed = function (piles, h) {

    let max = Math.max(...piles);

    let ans = 0;

    let Left = 1;
    let Right = max;

    while (Left <= Right) {

        let mid = Math.floor((Left + Right) / 2);

        let result = EatingSpeed(piles, mid);

        if (result <= h) {

            ans = mid;
            Right = mid - 1;

        } else {

            Left = mid + 1;

        }
    }

    return ans;

};
```

---

# Edge Cases

| Input | h | Output | Reason |
|-------|---|--------|--------|
| [1] | 1 | 1 | Smallest possible input |
| [10] | 1 | 10 | Finish the entire pile in one hour |
| [10] | 3 | 4 | Ceiling operation required |
| [3, 6, 7, 11] | 4 | 11 | One hour for each pile |
| [3, 6, 7, 11] | 30 | 1 | Enough available time |
| [3, 3] | 3 | 3 | Cannot transfer unused capacity |
| [5, 5, 5] | 6 | 3 | Duplicate pile sizes |
| [30, 11, 23, 4, 20] | 6 | 23 | Unsorted input |
| [1000000000] | 1 | 1000000000 | Maximum pile size |

---

# Common Mistakes

| Incorrect | Correct | Reason |
|-----------|---------|--------|
| Left = 0 | Left = 1 | Zero is not a valid eating speed |
| Right = piles.length | Right = max | Searching speeds, not indexes |
| Math.round() | Math.ceil() | Remaining bananas require another hour |
| i < arr.length - 1 | i < arr.length | Every pile must be processed |
| result === h | result <= h | Finishing earlier is allowed |
| Immediately return mid | Store ans and search left | Need minimum valid speed |
| return result | return ans | Return speed, not hours |

### Important JavaScript Note

Starting binary search from zero may cause division by zero.

```javascript
Math.ceil(7 / 0)

// Infinity
```

The original code starting from zero can still find the correct answer under the given constraints because `Infinity <= h` evaluates to false.

However, starting from one is better because zero is outside the valid search space.

---

# Interview Questions

## Q1. Why are we using binary search when the array is not sorted?

We are not performing binary search on the original array.

We are performing binary search on the ordered range of possible eating speeds.

The validity of eating speeds follows a monotonic false-to-true pattern.

---

## Q2. Why is the maximum pile size the upper boundary?

At an eating speed equal to the maximum pile size, Koko can finish every pile in one hour.

The problem guarantees that the available hours are at least equal to the number of piles.

Therefore, the maximum pile size is always a valid eating speed.

---

## Q3. Why do we use Math.ceil()?

Any remaining bananas require another complete hour.

Using normal division, Math.floor() or Math.round() can underestimate the required eating time.

---

## Q4. Why do we continue searching after finding a valid speed?

The question asks for the minimum valid eating speed.

A valid speed does not necessarily mean it is the minimum.

Therefore, we store the current valid answer and continue searching toward the left.

---

## Q5. Why use Math.max(...piles) instead of a loop?

The spread-based approach is concise and easy to understand.

```javascript
let max = Math.max(...piles);
```

Both the spread-based approach and a normal maximum-finding loop take O(n) time.

Their actual runtime may differ depending on the JavaScript engine.

For this problem, the maximum array length is 10,000, making Math.max(...piles) a suitable choice.

---

# Pattern Recognition — Binary Search on Answer

Whenever we encounter a problem that asks us to find a minimum or maximum possible value, we should check the following conditions:

1. Is there a range of possible answers?
2. Can we determine whether a particular answer is valid?
3. Does the validity follow a monotonic pattern?
4. Is checking every possible answer inefficient?

If these conditions are satisfied, we should consider Binary Search on Answer.

### Minimum Valid Answer Pattern

```text
False False False True True True True
                  ↑
              First True
```

