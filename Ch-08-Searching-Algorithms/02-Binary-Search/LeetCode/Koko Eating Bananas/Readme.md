# 875. Koko Eating Bananas

> **Difficulty:** Medium
>
> **Topics:** Array, Binary Search
>
> **Problem Link:** https://leetcode.com/problems/koko-eating-bananas/

---

## 1. Problem Statement

In this question, we have a character named **Koko**, who loves to eat bananas.

There are `n` piles of bananas, where the `ith` pile contains `piles[i]` bananas.

There are also guards who are responsible for protecting these bananas. However, the guards have temporarily gone away and will return after `h` hours.

During their absence, Koko wants to finish eating all the bananas before the guards return.

Koko can decide her bananas-per-hour eating speed, represented by an integer `k`.

Each hour, Koko selects one pile of bananas and eats a maximum of `k` bananas from that pile.

If the selected pile contains fewer than `k` bananas, she eats all the remaining bananas but cannot eat from another pile during the same hour.

Koko likes to eat slowly, but she also wants to finish all the bananas within the available `h` hours.

**Return the minimum positive integer `k` such that Koko can eat all the bananas within `h` hours.**

---

## 2. Understanding the Banana Piles

A **pile** simply means a collection or group of bananas kept together.

For example:

```javascript
piles = [3, 6, 7, 11]
```

Here, we have a total of 4 piles of bananas.

### Visual Representation

```text
  Pile 1        Pile 2        Pile 3        Pile 4

                                            🍌 🍌
                              🍌           🍌 🍌 🍌
                🍌 🍌 🍌      🍌 🍌 🍌     🍌 🍌 🍌
  🍌 🍌 🍌     🍌 🍌 🍌      🍌 🍌 🍌     🍌 🍌 🍌

      3             6             7            11
```

| Pile | Array Index | Number of Bananas |
|------|-------------|-------------------|
| Pile 1 | piles[0] | 3 |
| Pile 2 | piles[1] | 6 |
| Pile 3 | piles[2] | 7 |
| Pile 4 | piles[3] | 11 |

Therefore:

```text
Total number of piles = 4

Total number of bananas = 3 + 6 + 7 + 11
                        = 27
```

The number of piles and the number of bananas are two different things.

- The length of the array represents the total number of piles.
- Each element of the array represents the number of bananas in that particular pile.

### What Does the `ith` Pile Mean?

The statement:

> The ith pile has piles[i] bananas.

Simply means that the value at index `i` represents the number of bananas available in that particular pile.

```javascript
piles[0] = 3
piles[1] = 6
piles[2] = 7
piles[3] = 11
```

---

## 3. Understanding the Guards and Time Limit (h)

There are guards who are responsible for protecting the bananas.

However, the guards have temporarily gone away and will return after `h` hours.

Koko wants to take advantage of their absence and finish eating all the bananas before they return.

Here, `h` represents the total number of hours available to Koko.

For example:

```javascript
piles = [3, 6, 7, 11]
h = 8
```

This means:

- Koko has 4 piles of bananas.
- There are a total of 27 bananas.
- The guards will return after 8 hours.
- Koko must finish eating all the bananas within 8 hours.

### Visual Representation

```text
Guards Leave                         Guards Return
     |                                     |
     v                                     v
     [1] [2] [3] [4] [5] [6] [7] [8]

            Available Time = 8 Hours
```

Koko does not necessarily need to take exactly `h` hours.

She can finish eating earlier, but she cannot exceed the given time limit.

| Completion Time | Valid or Invalid |
|-----------------|------------------|
| 6 hours | Valid |
| 7 hours | Valid |
| 8 hours | Valid |
| 9 hours | Invalid |
| 10 hours | Invalid |

---

## 4. Understanding the Eating Speed (k)

Koko can decide how many bananas she wants to eat per hour.

This eating speed is represented by the variable `k`.

In simple words, `k` represents the maximum number of bananas Koko can eat from a selected pile in one hour.

For example:

```javascript
k = 2
```

This means Koko can eat a maximum of 2 bananas per hour.

| Eating Speed (k) | Meaning |
|------------------|---------|
| k = 1 | Maximum 1 banana per hour |
| k = 2 | Maximum 2 bananas per hour |
| k = 3 | Maximum 3 bananas per hour |
| k = 4 | Maximum 4 bananas per hour |
| k = 5 | Maximum 5 bananas per hour |

However, Koko must follow certain rules while eating bananas.

---

## 5. Important Rules

### Rule 1: Koko Can Select Only One Pile Per Hour

During each hour, Koko can select only one pile of bananas.

She cannot eat bananas from multiple piles during the same hour.

For example:

```javascript
piles = [3, 6, 7, 11]
k = 2
```

If Koko selects the first pile during the first hour:

```text
Before eating:

[3, 6, 7, 11]

After the first hour:

[1, 6, 7, 11]
```

The remaining piles are unchanged.

### Rule 2: Koko Can Eat a Maximum of k Bananas Per Hour

Suppose a pile contains 6 bananas, and Koko decides to eat 2 bananas per hour.

```javascript
pile = 6
k = 2
```

| Hour | Bananas Eaten | Remaining Bananas |
|------|---------------|-------------------|
| 1 | 2 | 4 |
| 2 | 2 | 2 |
| 3 | 2 | 0 |

Koko requires 3 hours to finish this pile.

### Rule 3: If a Pile Contains Fewer Than k Bananas

Suppose a pile contains only 3 bananas, but Koko's eating speed is 5 bananas per hour.

```javascript
pile = 3
k = 5
```

Since the pile contains only 3 bananas, Koko will eat all 3 bananas.

However, she cannot use her remaining eating capacity to eat bananas from another pile during the same hour.

```text
Eating Capacity   = 5 bananas
Available Bananas = 3 bananas

[🍌] [🍌] [🍌] [Unused] [Unused]
```

Even though Koko eats only 3 bananas, the entire hour will still be counted.

### Rule 4: Unused Eating Capacity Cannot Be Transferred

Consider the following example:

```javascript
piles = [3, 6]
k = 4
```

```text
Hour 1:

Before: [3, 6]
After:  [0, 6]

Hour 2:

Before: [0, 6]
After:  [0, 2]

Hour 3:

Before: [0, 2]
After:  [0, 0]
```

Total time required = 3 hours.

During the first hour, Koko eats only 3 bananas because the first pile contains only 3 bananas.

Although her eating capacity is 4 bananas per hour, she cannot eat the remaining one banana from the second pile during that hour.

**This is one of the most important conditions of the problem.**

---

## 6. What Exactly Does the Question Ask?

We are given:

```javascript
piles = [3, 6, 7, 11]
h = 8
```

From the given input, we already know:

- The total number of banana piles.
- The number of bananas in each pile.
- The total number of hours available before the guards return.

However, we do not know Koko's eating speed `k`.

Our task is to find how many bananas Koko should eat per hour so that she can finish all the bananas within the given time limit.

But there is one more important condition:

**Koko likes to eat slowly.**

Therefore, we cannot simply return any eating speed that allows her to finish all the bananas.

We must find the smallest possible valid eating speed.

### Objective

Return the minimum positive integer `k` that satisfies both conditions:

1. Koko must finish all the bananas within `h` hours.
2. Koko's eating speed must be as small as possible.

Remember that we need to return the eating speed `k`, not the total number of hours required.

---

## 7. Examples

### Example 1

**Input:**

```javascript
piles = [3, 6, 7, 11], h = 8
```

**Output:**

```javascript
4
```

**Explanation:**

At an eating speed of 4 bananas per hour, Koko takes 1, 2, 2, and 3 hours to finish the respective piles, totaling 8 hours.

Therefore, the minimum eating speed is 4.

### Example 2

**Input:**

```javascript
piles = [30, 11, 23, 4, 20], h = 5
```

**Output:**

```javascript
30
```

**Explanation:**

Koko has 5 piles and only 5 hours. She must finish each pile in exactly one hour.

Therefore, her minimum eating speed is 30 bananas per hour.

### Example 3

**Input:**

```javascript
piles = [30, 11, 23, 4, 20], h = 6
```

**Output:**

```javascript
23
```

**Explanation:**

At an eating speed of 23 bananas per hour, Koko takes 2 hours to finish the first pile and 1 hour for each remaining pile, totaling 6 hours.

Therefore, the minimum eating speed is 23.

---

## 8. Constraints

```text
1 <= piles.length <= 10^4

piles.length <= h <= 10^9

1 <= piles[i] <= 10^9
```

### Understanding the Constraints

| Constraint | Minimum | Maximum |
|------------|---------|---------|
| Number of piles | 1 | 10,000 |
| Available hours | piles.length | 1,000,000,000 |
| Bananas in each pile | 1 | 1,000,000,000 |

### Constraint 1: Number of Piles

```text
1 <= piles.length <= 10^4
```

The number of banana piles can range from 1 to 10,000.

```text
10^4 = 10,000
```

### Constraint 2: Available Hours

```text
piles.length <= h <= 10^9
```

The available time will always be greater than or equal to the total number of piles.

This guarantees that Koko has enough time to spend at least one hour on each pile.

For example, if there are 4 piles, Koko will have at least 4 hours available.

### Constraint 3: Number of Bananas in Each Pile

```text
1 <= piles[i] <= 10^9
```

An individual pile can contain anywhere between 1 banana and 1 billion bananas.

```text
10^9 = 1,000,000,000
```

### Why Are These Constraints Important?

Although the maximum number of piles is only 10,000, an individual pile can contain up to 1 billion bananas.

Therefore, the number of possible eating speeds can also be extremely large.

We must carefully consider these constraints before choosing an approach, because an inefficient approach may result in a **Time Limit Exceeded (TLE)** error.

---

## 9. Important Points to Remember

| Variable | Meaning |
|----------|---------|
| n | Total number of banana piles |
| piles[i] | Number of bananas in the ith pile |
| h | Total hours available before the guards return |
| k | Number of bananas Koko can eat per hour |

- Koko can select only one pile per hour.
- Koko cannot eat from multiple piles during the same hour.
- Unused eating capacity cannot be transferred to another pile.
- Every pile requires at least one hour to finish.
- Koko can finish earlier than the given deadline.
- Koko cannot exceed the given deadline.
- The answer must be the minimum valid eating speed.

---

## 10. Develop Your Thought Process

Before jumping into the solution, try to think about the following questions:

1. What happens if Koko eats only one banana per hour?
2. What happens if Koko increases her eating speed?
3. How can we calculate the time required to finish an individual pile?
4. What happens when a pile contains fewer bananas than `k`?
5. How can we calculate the total time required to finish all the piles?
6. How can we determine whether a particular eating speed is valid?
7. What is the minimum possible eating speed?
8. What is the maximum eating speed we need to consider?
9. Can multiple eating speeds satisfy the given time limit?
10. If multiple eating speeds are valid, how can we find the smallest one?
11. How do the given constraints affect our choice of algorithm?

---

> **Key Understanding:** The objective is not simply to finish eating all the bananas. The objective is to find the minimum eating speed that allows Koko to finish all the bananas within the given time limit.