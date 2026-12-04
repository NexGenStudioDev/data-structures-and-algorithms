# Intuition

The problem requires us to generate all possible subsets of an array containing unique elements.

For every element, we have two possibilities:

- Include the element in the current subset.
- Exclude the element from the current subset.

Therefore, an array containing `n` unique elements has exactly `2^n` possible subsets.

We can solve this problem using **Recursion and Backtracking**.

The idea is to start with an empty subset and gradually select elements from the original array. After exploring all possibilities associated with a selected element, we remove that element and explore the remaining possibilities.

This technique follows three fundamental steps:

- **Choose:** Add an element to the current subset.
- **Explore:** Recursively generate further subsets.
- **Undo:** Remove the selected element to explore another possibility.

This process ensures that every possible subset is generated without duplicates.

# Approach

## 1. Initialize the Result Array

Create an empty array to store all generated subsets.

```javascript
let Result = [];
```

## 2. Define the Recursive Function

Create a recursive function that accepts two parameters:

```javascript
function set(arr, i)
```

- `arr`: Represents the current subset.
- `i`: Represents the starting index from which we can select the next element.

Initially, no elements are selected, so we start with:

```javascript
set([], 0);
```

## 3. Store the Current Subset

Every recursive call represents a valid subset, including the empty subset.

Therefore, we store the current subset before exploring further possibilities.

```javascript
Result.push([...arr]);
```

### Why do we use the spread operator?

JavaScript arrays are reference types.

If we directly store `arr`, all entries in the result array will reference the same mutable array.

As backtracking modifies this array using `push()` and `pop()`, previously stored subsets would also change.

Using `[...arr]` creates an independent copy of the current subset and prevents this problem.

## 4. Explore the Remaining Elements

Use a loop starting from index `i`.

```javascript
for (let j = i; j < nums.length; j++)
```

Starting from `i` ensures that we only explore elements that come after the previously selected element.

This prevents repeated selections and duplicate subsets.

## 5. Choose the Current Element

Add the current element to the subset.

```javascript
arr.push(nums[j]);
```

For example:

```text
Current subset: [1]
Selected element: 2

After push: [1, 2]
```

## 6. Explore Further Possibilities

Recursively call the function with the next available index.

```javascript
set(arr, j + 1);
```

### Why `j + 1` instead of `i + 1`?

The variable `i` represents the starting index of the current recursive call, whereas `j` represents the index of the currently selected element.

Consider:

```text
nums = [1, 2, 3]

i = 0
j = 1

Selected element = 2
Current subset = [2]
```

Using `i + 1` would produce:

```javascript
set([2], 1);
```

This would allow us to select `2` again, generating an invalid subset such as `[2, 2]`.

Using `j + 1` produces:

```javascript
set([2], 2);
```

Now, only the remaining element `3` can be selected.

## 7. Backtrack

After the recursive call finishes, remove the previously selected element.

```javascript
arr.pop();
```

This restores the current subset to its previous state and allows us to explore another possibility.

For example:

```text
Current subset: [1, 2]

Explore all possibilities:
    [1, 2]
    [1, 2, 3]

After recursion returns:

pop(2)
    [1]

Select the next element:

push(3)
    [1, 3]
```

Without backtracking, previously selected elements would remain in the current subset and produce incorrect results.

# Recursion Tree

Consider the following input:

```javascript
nums = [1, 2, 3]
```

The recursion tree is:

```text
                         []
                    i = 0
                 /       |       \
              +1         +2       +3
              /           |         \
            [1]          [2]        [3]
           i = 1        i = 2      i = 3
          /     \           \
        +2       +3          +3
        /         \           \
     [1,2]       [1,3]       [2,3]
     i = 2       i = 3       i = 3
        |
       +3
        |
    [1,2,3]
     i = 3
```

Every node represents a valid subset.

The algorithm explores the recursion tree using **Depth-First Search (DFS)**, meaning that it explores one branch completely before moving to the next branch.

The subsets are generated in the following order:

```text
1. []
2. [1]
3. [1, 2]
4. [1, 2, 3]
5. [1, 3]
6. [2]
7. [2, 3]
8. [3]
```

# Understanding the Backtracking Process

The three most important statements in this solution are:

```javascript
arr.push(nums[j]);   // Choose
set(arr, j + 1);     // Explore
arr.pop();           // Undo
```

The following diagram illustrates how backtracking works:

```text
                  [1]
                   |
                push(2)
                   |
                [1, 2]
                   |
                push(3)
                   |
              [1, 2, 3]
                   |
                pop(3)
                   |
                [1, 2]
                   |
                pop(2)
                   |
                  [1]
                   |
                push(3)
                   |
                [1, 3]
                   |
                pop(3)
                   |
                  [1]
                   |
                pop(1)
                   |
                  []
```

After exploring a particular branch, backtracking restores the previous state so that another branch can be explored.

# Understanding the Base Case

Unlike traditional recursive solutions, this approach does not require an explicit base case.

The termination condition is handled by the loop itself.

```javascript
for (let j = i; j < nums.length; j++)
```

Suppose the current recursive call is:

```javascript
set([1, 2, 3], 3);
```

Here:

```text
i = 3
nums.length = 3
```

The loop condition becomes:

```javascript
3 < 3 // false
```

Therefore, the loop does not execute, and the function returns automatically.

The parent recursive call then resumes execution from:

```javascript
arr.pop();
```

This process continues until all possible branches have been explored.

An explicit base case can also be added after storing the current subset:

```javascript
Result.push([...arr]);

if (i === nums.length) return;
```

However, it is not necessary because the loop already handles termination.

# Dry Run

## Input

```javascript
nums = [1, 2, 3]
```

| Step | Operation | i | j | Current Subset | Action |
|------|-----------|---|---|----------------|--------|
| 1 | `set([], 0)` | 0 | — | `[]` | Store |
| 2 | `push(1)` | 0 | 0 | `[1]` | Choose |
| 3 | `set(arr, 1)` | 1 | — | `[1]` | Store |
| 4 | `push(2)` | 1 | 1 | `[1,2]` | Choose |
| 5 | `set(arr, 2)` | 2 | — | `[1,2]` | Store |
| 6 | `push(3)` | 2 | 2 | `[1,2,3]` | Choose |
| 7 | `set(arr, 3)` | 3 | — | `[1,2,3]` | Store |
| 8 | `pop()` | 2 | 2 | `[1,2]` | Backtrack |
| 9 | `pop()` | 1 | 1 | `[1]` | Backtrack |
| 10 | `push(3)` | 1 | 2 | `[1,3]` | Choose |
| 11 | `set(arr, 3)` | 3 | — | `[1,3]` | Store |
| 12 | `pop()` | 1 | 2 | `[1]` | Backtrack |
| 13 | `pop()` | 0 | 0 | `[]` | Backtrack |
| 14 | `push(2)` | 0 | 1 | `[2]` | Choose |
| 15 | `set(arr, 2)` | 2 | — | `[2]` | Store |
| 16 | `push(3)` | 2 | 2 | `[2,3]` | Choose |
| 17 | `set(arr, 3)` | 3 | — | `[2,3]` | Store |
| 18 | `pop()` | 2 | 2 | `[2]` | Backtrack |
| 19 | `pop()` | 0 | 1 | `[]` | Backtrack |
| 20 | `push(3)` | 0 | 2 | `[3]` | Choose |
| 21 | `set(arr, 3)` | 3 | — | `[3]` | Store |
| 22 | `pop()` | 0 | 2 | `[]` | Backtrack |

## Final Output

```javascript
[
    [],
    [1],
    [1, 2],
    [1, 2, 3],
    [1, 3],
    [2],
    [2, 3],
    [3]
]
```

# Why Does This Approach Work?

The algorithm guarantees that:

- Every recursive call generates a valid subset.
- Elements are always selected in increasing index order.
- Previously selected elements cannot be selected again.
- Backtracking restores the previous state after exploring each branch.
- Every possible combination of elements is explored.
- No duplicate subsets are generated because the input elements are unique and each subset is constructed in increasing index order.

Since every subset corresponds to exactly one path in the recursion tree, the algorithm generates all `2^n` subsets exactly once.

# Complexity

Let `n` be the number of elements in the input array.

- Time complexity: $$O(n \times 2^n)$$

There are exactly `2^n` possible subsets because each element can either be included or excluded.

The recursive function is called once for every subset.

For each recursive call, we create a copy of the current subset using:

```javascript
Result.push([...arr]);
```

Copying a subset can take up to `O(n)` time.

More precisely, each element appears in exactly half of all possible subsets. Therefore, the total number of elements copied across all subsets is:

$$n \times 2^{n-1}$$

Hence, the overall time complexity is:

$$O(n \times 2^n)$$

This is asymptotically optimal because the problem requires returning every possible subset explicitly.

- Space complexity: $$O(n \times 2^n)$$

The result array stores all `2^n` possible subsets.

Additionally, the algorithm uses:

| Component | Space Complexity |
|-----------|------------------|
| Current subset | O(n) |
| Recursive call stack | O(n) |
| Result array | O(n × 2^n) |

The maximum recursion depth is `n + 1`, including the initial call with the empty subset.

Therefore:

- **Auxiliary Space:** $$O(n)$$
- **Total Space Including Output:** $$O(n \times 2^n)$$

# Code

```javascript []
/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var subsets = function (nums) {
    let Result = [];

    function set(arr, i) {

        // Store an independent copy of the current subset
        Result.push([...arr]);

        // Explore all remaining elements
        for (let j = i; j < nums.length; j++) {

            // Step 1: Choose the current element
            arr.push(nums[j]);

            // Step 2: Explore remaining possibilities
            set(arr, j + 1);

            // Step 3: Undo the selection (Backtrack)
            arr.pop();
        }
    }

    // Start with an empty subset and index 0
    set([], 0);

    return Result;
};
```