# **Intuition**

We are given a string `hamsters` consisting of two types of characters:

- `'H'` — Represents a hamster at index `i`.
- `'.'` — Represents an empty position where we can place a food bucket.

Our task is to place the **minimum number of food buckets** such that every hamster has access to food.

A hamster can eat food only if a food bucket is placed immediately to its left or right.

For visualization, we will represent a food bucket using `'F'`.

```
H F       → Hamster can eat food.

F H       → Hamster can eat food.

H . F     → Hamster cannot eat food.

H F H     → Both hamsters can share one food bucket.
```

The most important observation is that **one food bucket can feed a maximum of two hamsters** when placed between them.

## **Understanding the Problem**

Consider the following example:

```
Input: hamsters = "H...H"

Index:     0   1   2   3   4
         ┌───┬───┬───┬───┬───┐
         │ H │ . │ . │ . │ H │
         └───┴───┴───┴───┴───┘
```

### **Case 1: Placing one food bucket**

```
H F . . H
└─┘     ↑
        Hungry
```

The first hamster can eat food, but the second hamster cannot because the food bucket is too far away.

### **Case 2: Placing two buckets incorrectly**

```
H F F . H
└─┘     ↑
        Hungry
```

Even though we have placed two food buckets, the second hamster still cannot access food.

Therefore, the position of the food bucket is equally important as the number of food buckets.

### **Case 3: Placing food buckets correctly**

```
Index:     0   1   2   3   4
         ┌───┬───┬───┬───┬───┐
         │ H │ F │ . │ F │ H │
         └───┴───┴───┴───┴───┘
           └───┘       └───┘
            Fed         Fed
```

Now both hamsters have access to food.

```
Output: 2
```

## **The Main Challenge**

Consider another example:

```
Input: hamsters = ".H.H."
```

We can place two food buckets on the outer sides:

![Screenshot_20261207_122007.png](https://assets.leetcode.com/users/images/0323d619-6508-436d-b16a-5fb95669d7b1_1796626288.883872.png)


Instead of placing two separate food buckets, we can place a single bucket between the two hamsters.

This gives us the intuition to use a **Greedy Algorithm**.

# **Approach**

## **Greedy Algorithm — Single Traversal**

We traverse the string from left to right using a pointer `P1`.

Whenever we encounter a hamster, we check its neighbouring positions and make the best possible local decision.

Our priority will be:

```
1. Check whether the hamster already has food.
2. Try placing food on the right.
3. Otherwise, try placing food on the left.
4. If none is possible, return -1.
```

## **Step 1: Initialize Variables**

```
int len = hamsters.size();
int food = 0;
```

- `len` stores the total length of the string.
- `food` stores the total number of food buckets placed.

Now traverse the string:

```
for (int P1 = 0; P1 < len; P1++)
```

## **Step 2: Skip Empty Positions and Food Buckets**

```
if (hamsters[P1] != 'H') {
    continue;
}
```

We only need to make decisions when we encounter a hamster.

If the current position contains `'.'` or `'F'`, we skip the current iteration.

```
Index:     0   1   2   3   4
         ┌───┬───┬───┬───┬───┐
         │ H │ F │ H │ . │ H │
         └───┴───┴───┴───┴───┘
               ↑
               P1

Current character = F

Continue → Move P1 to index 2
```

There is no need to manually increment the pointer because the `for` loop automatically performs `P1++`.

## **Step 3: Check Whether the Hamster Already Has Food**

```
if (P1 > 0 && hamsters[P1 - 1] == 'F') {
    continue;
}
```

Before placing a new food bucket, we check whether the current hamster already has a food bucket immediately to its left.

```
Index:     0   1   2   3   4
         ┌───┬───┬───┬───┬───┐
         │ H │ F │ H │ . │ H │
         └───┴───┴───┴───┴───┘
               ↑   ↑
              Food P1
```

Here, the hamster at index `2` can already eat food from index `1`.

Therefore, placing another food bucket for this hamster is unnecessary.

We simply execute `continue` and move to the next iteration.

### **Why do we check only the left side?**

Because we are traversing from left to right.

Any food bucket placed during an earlier iteration that feeds the current hamster must be on its immediate left. A bucket on its right could not have been placed by an earlier hamster.

Therefore, checking the left side is sufficient in this particular algorithm.

## **Step 4: Prefer Placing Food on the Right Side**

```
else if (P1 + 1 < len && hamsters[P1 + 1] == '.') {
    hamsters[P1 + 1] = 'F';
    food++;
}
```

If the current hamster does not already have food, we first try placing a food bucket immediately to its right.

### **Why do we prefer the right side?**

Because there may be another hamster at index `P1 + 2`.

By placing food at index `P1 + 1`, both hamsters can potentially share the same food bucket.

![Screenshot_20261207_122933.png](https://assets.leetcode.com/users/images/18fef99c-8f03-4181-9655-9536e91da407_1796626868.3578343.png)



This is the main **greedy decision** of our algorithm.

## **Step 5: Otherwise, Place Food on the Left**

```
else if (P1 > 0 && hamsters[P1 - 1] == '.') {
    hamsters[P1 - 1] = 'F';
    food++;
}
```

If placing food on the right is not possible, we check whether the left position is empty.

For example:

```
Input: hamsters = ".H"

Index:     0   1
         ┌───┬───┐
         │ . │ H │
         └───┴───┘
               ↑
               P1
```

The hamster is at the last index, so there is no right position available.

However, the left position is empty.

```
Before:  . H

After:   F H
         └─┘
         Fed

food = 1
```

We place a food bucket on the left and increment the count.

## **Step 6: Handle Impossible Cases**

```
else {
    return -1;
}
```

If the hamster:

- Does not already have food.
- Cannot have food placed on its right.
- Cannot have food placed on its left.

Then it is impossible to feed every hamster.

For example:

```
Input: hamsters = "HHH"

Index:     0   1   2
         ┌───┬───┬───┐
         │ H │ H │ H │
         └───┴───┴───┘
           ↑
           P1

Left  → Does not exist
Right → Occupied by another hamster

Output: -1
```

We immediately return `-1`.

## **Algorithm Flowchart**

# Dry Run

## Example 1: Multiple Hamsters Sharing Food Buckets

### Input

```cpp
hamsters = "H.H.H"
```

### Expected Output

```cpp
2
```

## Initial State

We have three hamsters and two empty positions.

- `H` → Hamster
- `.` → Empty position
- `F` → Food bucket
- `P1` → Current pointer
- `food` → Total number of food buckets

```text
Index:     0   1   2   3   4
         ┌───┬───┬───┬───┬───┐
         │ H │ . │ H │ . │ H │
         └───┴───┴───┴───┴───┘
           ↑
           P1

len  = 5
food = 0
```

---

## Iteration 1: P1 = 0

```text
Index:     0   1   2   3   4
         ┌───┬───┬───┬───┬───┐
         │ H │ . │ H │ . │ H │
         └───┴───┴───┴───┴───┘
           ↑   ↑
           P1  Right
```

### Condition 1: Is the current position not a hamster?

```cpp
if (hamsters[P1] != 'H')
```

```text
hamsters[0] != 'H'

'H' != 'H' → false
```

The current position contains a hamster, so we do not skip it.

### Condition 2: Does the hamster already have food on its left?

```cpp
if (P1 > 0 && hamsters[P1 - 1] == 'F')
```

```text
0 > 0 → false
```

The hamster is at the first index, so there is no left position.

### Condition 3: Can we place food on the right?

```cpp
else if (P1 + 1 < len && hamsters[P1 + 1] == '.')
```

```text
0 + 1 < 5          → true
hamsters[1] == '.' → true

true && true → true
```

The right position is empty, so we place a food bucket.

```cpp
hamsters[P1 + 1] = 'F';
food++;
```

### Updated State

```text
Index:     0   1   2   3   4
         ┌───┬───┬───┬───┬───┐
         │ H │ F │ H │ . │ H │
         └───┴───┴───┴───┴───┘
           ↑   │   ↑
           └───┴───┘
           Both hamsters
            can eat food

food = 1
```

The food bucket at index `1` can feed both hamsters at indices `0` and `2`.

The `for` loop increments the pointer.

```text
P1 = 0 → 1
```

---

## Iteration 2: P1 = 1

```text
Index:     0   1   2   3   4
         ┌───┬───┬───┬───┬───┐
         │ H │ F │ H │ . │ H │
         └───┴───┴───┴───┴───┘
               ↑
               P1

food = 1
```

### Condition 1: Is the current position not a hamster?

```cpp
if (hamsters[P1] != 'H') {
    continue;
}
```

```text
hamsters[1] != 'H'

'F' != 'H' → true
```

The current position contains a food bucket, not a hamster.

Therefore, `continue` executes.

### What does continue do here?

It skips all remaining conditions of the current iteration and transfers control to the increment section of the `for` loop.

```text
        continue
            │
            ▼
          P1++
            │
            ▼
      Next iteration
```

### Updated State

```text
hamsters = "HFH.H"
food     = 1
P1       = 2
```

No new food bucket is placed.

---

## Iteration 3: P1 = 2

```text
Index:     0   1   2   3   4
         ┌───┬───┬───┬───┬───┐
         │ H │ F │ H │ . │ H │
         └───┴───┴───┴───┴───┘
               ↑   ↑   ↑
              Left P1 Right
```

### Condition 1: Is the current position not a hamster?

```cpp
if (hamsters[P1] != 'H')
```

```text
'H' != 'H' → false
```

The current position contains a hamster.

### Condition 2: Does the hamster already have food on its left?

```cpp
if (P1 > 0 && hamsters[P1 - 1] == 'F') {
    continue;
}
```

```text
2 > 0                    → true
hamsters[2 - 1] == 'F'   → true
hamsters[1] == 'F'       → true

true && true → true
```

The hamster already has a food bucket immediately to its left.

```text
             Food
               ↓
         ┌───┬───┬───┐
         │ H │ F │ H │
         └───┴───┴───┘
           ↑   │   ↑
           └───┴───┘
          Both are fed
```

Therefore, there is no need to place another food bucket for this hamster.

We execute:

```cpp
continue;
```

### Why is this condition important?

Without checking the left position, the algorithm might place another food bucket on the right unnecessarily.

```text
Already fed:

H F H . H
    ↑
    P1
```

Although the right position is empty, the current hamster does not need another bucket.

The `continue` statement prevents the remaining conditions from executing.

### Updated State

```text
hamsters = "HFH.H"
food     = 1
P1       = 3
```

---

## Iteration 4: P1 = 3

```text
Index:     0   1   2   3   4
         ┌───┬───┬───┬───┬───┐
         │ H │ F │ H │ . │ H │
         └───┴───┴───┴───┴───┘
                       ↑
                       P1

food = 1
```

### Condition 1: Is the current position not a hamster?

```cpp
if (hamsters[P1] != 'H') {
    continue;
}
```

```text
hamsters[3] != 'H'

'.' != 'H' → true
```

The current position is empty.

Since we only make decisions when we encounter a hamster, we skip this iteration.

```cpp
continue;
```

### Updated State

```text
hamsters = "HFH.H"
food     = 1
P1       = 4
```

---

## Iteration 5: P1 = 4

```text
Index:     0   1   2   3   4
         ┌───┬───┬───┬───┬───┐
         │ H │ F │ H │ . │ H │
         └───┴───┴───┴───┴───┘
                       ↑   ↑
                      Left P1
```

### Condition 1: Is the current position not a hamster?

```cpp
if (hamsters[P1] != 'H')
```

```text
'H' != 'H' → false
```

The current position contains a hamster.

### Condition 2: Does the hamster already have food on its left?

```cpp
if (P1 > 0 && hamsters[P1 - 1] == 'F')
```

```text
4 > 0              → true
hamsters[3] == 'F' → false

true && false → false
```

The hamster does not have food on its left.

### Condition 3: Can we place food on the right?

```cpp
else if (P1 + 1 < len && hamsters[P1 + 1] == '.')
```

```text
4 + 1 < 5

5 < 5 → false
```

The hamster is at the last index.

```text
             Valid indices       Invalid index
           0   1   2   3   4          5
         ┌───┬───┬───┬───┬───┐     ┌───┐
         │ H │ F │ H │ . │ H │     │ X │
         └───┴───┴───┴───┴───┘     └───┘
                           ↑          ↑
                           P1        P1+1
```

Because of short-circuit evaluation in C++, the second condition is not evaluated when the first condition is false.

This prevents accessing a nonexistent neighbouring position.

### Condition 4: Can we place food on the left?

```cpp
else if (P1 > 0 && hamsters[P1 - 1] == '.')
```

```text
4 > 0              → true
hamsters[3] == '.' → true

true && true → true
```

The left position is empty.

Therefore, we place a food bucket at index `3`.

```cpp
hamsters[P1 - 1] = 'F';
food++;
```

### Updated State

```text
Index:     0   1   2   3   4
         ┌───┬───┬───┬───┬───┐
         │ H │ F │ H │ F │ H │
         └───┴───┴───┴───┴───┘
           ↑   │   ↑   │   ↑
           └───┴───┘   └───┘
           Shared       Last
            Food       Hamster

food = 2
```

The `for` loop increments the pointer.

```text
P1 = 4 → 5
```

---

## Loop Termination

```cpp
P1 < len
```

```text
5 < 5 → false
```

The loop terminates.

Finally, we return the total number of food buckets.

```cpp
return food;
```

### Final Output

```text
2
```

---

## Complete Dry Run Table

| Iteration | P1 | Current Character | Operation | Updated String | Food |
|-----------|----|-------------------|-----------|----------------|------|
| Initial   | 0  | H | Initialize | `H.H.H` | 0 |
| 1 | 0 | H | Place food on the right | `HFH.H` | 1 |
| 2 | 1 | F | Skip food bucket | `HFH.H` | 1 |
| 3 | 2 | H | Already has food on the left | `HFH.H` | 1 |
| 4 | 3 | . | Skip empty position | `HFH.H` | 1 |
| 5 | 4 | H | Place food on the left | `HFHFH` | 2 |
| End | 5 | — | Return food | `HFHFH` | 2 |

---

# Example 2: Why We Prefer the Right Side

### Input

```cpp
hamsters = ".H.H."
```

### Initial State

```text
Index:     0   1   2   3   4
         ┌───┬───┬───┬───┬───┐
         │ . │ H │ . │ H │ . │
         └───┴───┴───┴───┴───┘

food = 0
```

### Iteration 1: P1 = 0

Current character is `.`.

Skip using `continue`.

### Iteration 2: P1 = 1

Current character is `H`.

Both left and right positions are empty.

However, we prioritize the right position because another hamster may share the same food bucket.

```text
Before:

. H . H .
  ↑
  P1

After:

. H F H .
  ↑ │ ↑
  └─┴─┘
  Shared food

food = 1
```

### Iteration 3: P1 = 2

Current character is `F`.

Skip using `continue`.

### Iteration 4: P1 = 3

Current character is `H`.

The left position already contains food.

```text
. H F H .
    ↑ ↑
  Food P1
```

Skip using `continue`.

### Iteration 5: P1 = 4

Current character is `.`.

Skip using `continue`.

### Final State

```text
         ┌───┬───┬───┬───┬───┐
         │ . │ H │ F │ H │ . │
         └───┴───┴───┴───┴───┘
               ↑   │   ↑
               └───┴───┘
               Both fed
```

### Output

```text
1
```

This example demonstrates why placing food on the right is a better greedy preference.

---

# Example 3: Impossible Case

### Input

```cpp
hamsters = ".HHH."
```

### Initial State

```text
Index:     0   1   2   3   4
         ┌───┬───┬───┬───┬───┐
         │ . │ H │ H │ H │ . │
         └───┴───┴───┴───┴───┘

food = 0
```

### Iteration 1: P1 = 0

Current character is `.`.

Skip the current iteration.

### Iteration 2: P1 = 1

Current character is `H`.

```text
Left position  = .
Right position = H
```

The right position is occupied, but the left position is empty.

Therefore, place food on the left.

```text
F H H H .
└─┘

food = 1
```

### Iteration 3: P1 = 2

Current character is `H`.

```text
Index:     0   1   2   3   4
         ┌───┬───┬───┬───┬───┐
         │ F │ H │ H │ H │ . │
         └───┴───┴───┴───┴───┘
               ↑   ↑   ↑
              Left P1 Right
```

Now check all the conditions:

```text
Already has food on left? → No
Can place food on right?  → No
Can place food on left?   → No
```

Both neighbouring positions are occupied by other hamsters.

Therefore, this hamster cannot be fed.

```cpp
else {
    return -1;
}
```

### Output

```text
-1
```

Even though empty positions exist elsewhere in the string, the middle hamster cannot access them.

---



# **Why Does the Greedy Approach Work?**

While traversing from left to right, all previously processed hamsters already have access to food.

When we encounter an unfed hamster, placing a bucket on its left can only help that hamster or a previously processed hamster.

However, placing a bucket on its right can feed both the current hamster and a future hamster.

```
Left-side preference:

F H . H .
└─┘   ↑
      Needs food


Right-side preference:

. H F H .
  └─┴─┘
  Both are fed
```

If both neighbouring positions are available, choosing the right position cannot be worse than choosing the left position, because previous hamsters are already fed.

Therefore, we prioritize the right position whenever possible.

This ensures that we minimize the number of food buckets without needing backtracking, dynamic programming, or additional data structures.

# **Edge Cases**

| Input     | Bucket placement | Output | Explanation                 |
| --------- | ---------------- | ------ | --------------------------- |
| `"H"`     | Impossible       | -1     | No empty position           |
| `"HH"`    | Impossible       | -1     | No space for food           |
| `"HHH"`   | Impossible       | -1     | Hamsters cannot be fed      |
| `"."`     | `.`              | 0      | No hamster                  |
| `"..."`   | `...`            | 0      | No hamsters                 |
| `"H."`    | `HF`             | 1      | Food on the right           |
| `".H"`    | `FH`             | 1      | Food on the left            |
| `"H.H"`   | `HFH`            | 1      | Shared food bucket          |
| `".H.H."` | `.HFH.`          | 1      | Shared food bucket          |
| `"H...H"` | `HF.FH`          | 2      | Separate buckets required   |
| `"H.H.H"` | `HFHFH`          | 2      | Three hamsters, two buckets |
| `".HH."`  | `FHHF`           | 2      | Food on both outer sides    |
| `"H.HH"`  | Impossible       | -1     | Last hamster cannot be fed  |

## **Important Boundary Conditions**

### **Left-side boundary**

```
P1 > 0
```

This ensures that `P1 - 1` is a valid index.

### **Right-side boundary**

```
P1 + 1 < len
```

This ensures that `P1 + 1` is a valid character position in the string.

Always check boundaries before accessing neighbouring positions.

# **Complexity**

- **Time Complexity:** \\(O(n)\\)

  We traverse the string only once. Each iteration performs a constant number of comparisons and operations.
- **Auxiliary Space Complexity:** \\(O(1)\\)

  We modify the working string directly and use only a constant number of variables.

  Since the string is passed by value, copying the original input may require \\(O(n)\\) additional space. Excluding that input copy, the auxiliary space complexity is \\(O(1)\\).

# **Code**

```
class Solution {
public:
    int minimumBuckets(string hamsters) {

        int len = hamsters.size();
        int food = 0;

        for (int P1 = 0; P1 < len; P1++) {

            // Skip empty positions and food buckets
            if (hamsters[P1] != 'H') {
                continue;
            }

            // Case 1: Hamster already has food on its left
            if (P1 > 0 && hamsters[P1 - 1] == 'F') {
                continue;
            }

            // Case 2: Prefer placing food on the right
            else if (P1 + 1 < len && hamsters[P1 + 1] == '.') {
                hamsters[P1 + 1] = 'F';
                food++;
            }

            // Case 3: Otherwise, place food on the left
            else if (P1 > 0 && hamsters[P1 - 1] == '.') {
                hamsters[P1 - 1] = 'F';
                food++;
            }

            // Case 4: Feeding the hamster is impossible
            else {
                return -1;
            }
        }

        return food;
    }
};
```

