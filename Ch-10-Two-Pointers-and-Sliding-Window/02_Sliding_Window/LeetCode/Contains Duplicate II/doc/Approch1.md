# **Intuition**

The problem asks us to find two equal elements in an array such that the absolute difference between their indices is less than or equal to `k`.

There are two conditions that must be satisfied:

- `nums[i] == nums[j]`
- `Math.abs(i - j) <= k`

A brute-force approach would compare every element with the next `k` elements. However, this leads to repeated comparisons.

Instead, we can optimize this problem using the **Sliding Window + HashSet** technique.

### **Why Sliding Window?**

The main concept of Sliding Window is that it only keeps track of the relevant data within its current window.

Whenever an element moves outside the window, it is no longer relevant to the current operation.

Since this problem requires us to find duplicates within a distance of `k`, we do not need to remember all previously visited elements. We only need to maintain the elements within the allowed distance.

### **Why HashSet?**

A HashSet allows us to efficiently perform three operations:

| Operation | Method           | Average Time |
| --------- | ---------------- | ------------ |
| Search    | `store.has()`    | O(1)         |
| Insertion | `store.add()`    | O(1)         |
| Deletion  | `store.delete()` | O(1)         |

By combining Sliding Window and HashSet, we can maintain the relevant elements and detect duplicates without repeatedly traversing the window.

**Sliding Window decides which elements to remember, while HashSet helps us quickly check whether an element already exists.**

# **Approach**

We use two pointers moving in the same direction to maintain a valid sliding window.

### **Step 1: Initialize the variables**

```
let len = nums.length;

let P1 = 0;
let P2 = 0;

let store = new Set();
```

- `P1`: Represents the left boundary of the window.
- `P2`: Represents the right boundary and the current element.
- `store`: Stores previously processed elements within the valid window.

### **Step 2: Maintain a valid window**

```
if (Math.abs(P1 - P2) > k) {
    store.delete(nums[P1]);
    P1++;
}
```

If the distance between the two pointers becomes greater than `k`, the leftmost element is outside the allowed range.

Therefore, we remove that element from the Set and move `P1` forward.

This ensures that the Set contains only the elements that can form a valid duplicate with the current element.

We use `> k` instead of `>= k` because a distance equal to `k` is also valid.

### **Step 3: Check for duplicates**

```
if (store.has(nums[P2])) {
    return true;
}
```

Once the window is valid, we check whether the current element already exists in the Set.

If it exists, both conditions of the problem are satisfied:

- Another element with the same value exists.
- Its index distance from the current element is at most `k`.

Therefore, we immediately return `true`.

### **Step 4: Add the current element**

```
store.add(nums[P2]);
```

If the current element does not exist in the Set, we insert it so that future elements can be compared with it.

It is important to check for duplicates **before inserting the current element**. Otherwise, the element would be compared with itself.

### **Step 5: Move the window forward**

```
P2++;
```

Increment the right pointer to process the next element.

Both pointers move only in the forward direction, making this a **Same Direction Two Pointers** pattern.

### **Step 6: Return the result**

```
return false;
```

If we complete the entire traversal without finding a valid duplicate, return `false`.

## **Dry Run**

**Input:**

```
nums = [1, 2, 3, 1, 1]
k = 2
```

**Initially:**

```
P1 = 0
P2 = 0
store = {}
```

| Iteration | P1 | P2 | Current value | Set after operation | Action                         |
| --------- | -- | -- | ------------- | ------------------- | ------------------------------ |
| 1         | 0  | 0  | 1             | {1}                 | Add 1                          |
| 2         | 0  | 1  | 2             | {1, 2}              | Add 2                          |
| 3         | 0  | 2  | 3             | {1, 2, 3}           | Add 3                          |
| 4         | 1  | 3  | 1             | {2, 3, 1}           | Remove old 1 and add current 1 |
| 5         | 2  | 4  | 1             | {3, 1}              | Remove 2 and return true       |

### **Iteration 4: Removing an irrelevant element**

When `P2 = 3` and `P1 = 0`:

```
Math.abs(0 - 3) > 2

3 > 2 // true
```

The window becomes invalid because the distance exceeds `k`.

Before shrinking the window

![Screenshot_20261129_211339.png](https://assets.leetcode.com/users/images/8d0914c1-4c03-498c-9457-ffb4a375c0f4_1795967119.0819874.png)



The first `1` is no longer relevant because it is outside the current window.

### **Iteration 5: Finding a valid duplicate**

When `P2` reaches index `4`, we remove `2` from the Set because it is outside the allowed distance and move `P1` to index `2`.




![Screenshot_20261129_211512.png](https://assets.leetcode.com/users/images/575e8d5e-c767-4361-80f9-a283db88a2d0_1795967178.4503715.png)

The duplicate elements exist at indices `3` and `4`.


```js
nums[3] == nums[4]       // true
Math.abs(3 - 4) <= 2     // true
```


Both conditions are satisfied.

Output: `true`

## **Important Observations**

### **Why do we use&#x20;**`if`**&#x20;instead of&#x20;**`while`**&#x20;to shrink the window?**

The right pointer moves only one position in every iteration.

Therefore, the window can exceed the allowed distance by at most one position. Removing one element is sufficient to make the window valid again.

### **Why is the maximum window size&#x20;**`k + 1`**?**

The value `k` represents the distance between indices, not the number of elements.

For example, when `k = 3`:

```
Index:    0    1    2    3
         [10, 20, 30, 40]
          P1            P2
```

- Index distance = `P2 - P1 = 3`
- Window size = `P2 - P1 + 1 = 4`

Therefore, the maximum window size is `k + 1`.

### **Is Math.abs() necessary?**

No. Since `P2` is always greater than or equal to `P1`, we can also use:

```
if (P2 - P1 > k)
```

Both conditions work correctly.

# **Complexity**

- **Time complexity:** \\(O(n)\\) on average.

  We traverse the array only once. Each element is inserted into and removed from the HashSet at most once.

  Since searching, insertion and deletion take O(1) time on average, the overall time complexity is O(n).
- **Space complexity:** \\(O(\min(n,k+1))\\)

  Instead of storing the entire array, the HashSet maintains only the relevant elements within the current sliding window.

  The maximum number of elements stored is `k + 1`, bounded by the array length `n`.

# **Code**

```js
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
var containsNearbyDuplicate = function (nums, k) {

    let len = nums.length;

    let P1 = 0;
    let P2 = 0;

    let store = new Set();

    while (P2 < len) {

        // Shrink the window if the distance exceeds k
        if (Math.abs(P1 - P2) > k) {

            // Remove the element outside the valid window
            store.delete(nums[P1]);

            // Move the left pointer forward
            P1++;

        }

        // Check if a duplicate exists within the window
        if (store.has(nums[P2])) {
            return true;
        }

        // Add the current element to the Set
        store.add(nums[P2]);

        // Move the right pointer forward
        P2++;

    }

    // No valid duplicate found
    return false;

};
```

# **Key Takeaway**

Whenever a problem requires finding duplicates or maintaining information within a limited range or index distance, consider the **Sliding Window + HashSet** technique.

The Sliding Window eliminates irrelevant data, while the HashSet provides efficient searching, insertion and deletion. Together, they help us avoid repeated comparisons and achieve linear average time complexity.