## Intuition

Before solving the problem, let's first understand what the problem is asking us to do.

We are given a string that contains characters and digits in alternating positions.

For example:

```text
s = "a1c2e3"

Index:    0   1   2   3   4   5
          a   1   c   2   e   3
          ↑   ↑   ↑   ↑   ↑   ↑
        Char Num Char Num Char Num
```


![Screenshot_20261213_120429.png](https://assets.leetcode.com/users/images/9a1b3dc8-9aca-43a2-ab3e-b71ffd380a78_1797143737.6247816.png)




Our task is to replace every digit by shifting its previous character forward in the alphabet.

For example:

- After `a`, we have `1`. Move `a` one position forward to get `b`.
- After `c`, we have `2`. Move `c` two positions forward to get `e`.
- After `e`, we have `3`. Move `e` three positions forward to get `h`.

```text
a + 1 = b
c + 2 = e
e + 3 = h
```

Remember, we only replace the digits. The original characters remain unchanged.

```text
Input:    a  1  c  2  e  3
             ↓     ↓     ↓
Output:   a  b  c  e  e  h

Final Answer: "abceeh"
```

### Initial Thought Process

If we carefully observe the string, we can notice a pattern:

- Characters are always present at even indices.
- Digits are always present at odd indices.
- Every digit depends only on its previous character.

So, what if we use two pointers?

One pointer can point to the character, and another pointer can point to the digit.

Using these two pointers, we can easily process each character-digit pair and move forward without checking every index separately.

This is where the **Two Pointers Approach** comes into the picture.

---

## Understanding Character Shifting

Before understanding the complete approach, we need to understand how to shift a character in JavaScript.

Computers represent characters using numeric codes.

For lowercase English letters, their character codes are:

```text
Character:  a    b    c    d    e    f    g    h
            ↓    ↓    ↓    ↓    ↓    ↓    ↓    ↓
Code:      97   98   99  100  101  102  103  104
```
![Screenshot_20261213_120553.png](https://assets.leetcode.com/users/images/b2e59081-5cfb-42ff-956e-ad65d5b09d5a_1797143910.2710981.png)




Notice that every next character has a code that is one greater than the previous character.

Therefore, if we want to move from `a` to `c`, we simply add `2` to the character code of `a`.

```text
        +1       +1
   a --------> b --------> c

   97          98          99
```


![f3ee4379-3b15-4f20-818c-c0b9bdb80436.png](https://assets.leetcode.com/users/images/9417e59d-8e6e-4cd5-9324-50d1de30cc9e_1797144271.1972163.png)


JavaScript provides two built-in methods to perform this operation.

### 1. charCodeAt()

This method converts a character into its numeric character code.

```javascript
"a".charCodeAt(0); // 97
"b".charCodeAt(0); // 98
"c".charCodeAt(0); // 99
```

### 2. String.fromCharCode()

This method performs the opposite operation.

It converts a numeric character code back into a character.

```javascript
String.fromCharCode(97); // "a"
String.fromCharCode(98); // "b"
String.fromCharCode(99); // "c"
```

### Combining Both Methods


Suppose we want to shift `c` by `2` positions.

```text
Step 1: Convert 'c' into its character code.

        c → 99

Step 2: Add the digit.

        99 + 2 = 101

Step 3: Convert the new code back into a character.

        101 → e

Result: 'e'
```

![Screenshot_20261213_120834.png](https://assets.leetcode.com/users/images/e1aa1c96-72f0-4707-bb2b-1f86cfed8946_1797143998.2258756.png)


Using this logic, we can create a simple helper function:

```javascript
function shift(char, n) {
    return String.fromCharCode(char.charCodeAt(0) + n);
}
```

Examples:

```javascript
shift("a", 1); // "b"
shift("c", 2); // "e"
shift("e", 3); // "h"
shift("a", 0); // "a"
```

Now we know how to shift any character within the valid range.

---

## Approach — Two Pointers

### Step 1: Convert the string into an array

In JavaScript, strings are immutable.

In simple words, we cannot directly change an individual character inside a string.

Therefore, we convert the string into an array using `split()`.

```javascript
s = s.split("");
```

```text
Before:

"a1c2e3"

After:

["a", "1", "c", "2", "e", "3"]
```

Now we can easily update any element using its index.

### Step 2: Initialize two pointers

```javascript
let P1 = 0;
let P2 = 1;
```

- `P1` points to the character.
- `P2` points to the digit.


![Screenshot_20261213_121429.png](https://assets.leetcode.com/users/images/0ae765dd-3061-444f-a311-01e81482efa2_1797144348.6736445.png)


### Step 3: Replace the digit

We take the character from `P1` and the digit from `P2`.

Then we pass both values to our `shift()` function.

```javascript
s[P2] = shift(s[P1], Number(s[P2]));
```

For example:

```text
P1 points to 'a'
P2 points to '1'

shift('a', 1) = 'b'
```

We replace the digit with the new character.

```text
Before:  [a, 1, c, 2, e, 3]
             ↓
After:   [a, b, c, 2, e, 3]
```

### Step 4: Move both pointers forward

```javascript
P1 += 2;
P2 += 2;
```




Why do we move both pointers by two positions instead of one?

Because the string follows an alternating pattern of characters and digits.

```text
        Character → Digit → Character → Digit

Index:      0         1         2         3
```

After processing the first pair, we directly move to the next pair.

![Screenshot_20261213_121530.png](https://assets.leetcode.com/users/images/89c4dd6b-a8be-4beb-9367-d812d73ac9fb_1797144406.701321.png)

```text
Index:    0     1     2     3     4     5
        +-----+-----+-----+-----+-----+-----+
Array:  |  a  |  b  |  c  |  2  |  e  |  3  |
        +-----+-----+-----+-----+-----+-----+
                       ↑     ↑
                      P1    P2
```

### Step 5: Repeat until all digits are replaced

We continue this process as long as `P2` is inside the array.

```javascript
while (P2 < len)
```

Finally, convert the array back into a string.

```javascript
return s.join("");
```

---

## Dry Run

### Input

```text
s = "a1c2e3"
```

### Initial State



```text
Index:    0     1     2     3     4     5
        +-----+-----+-----+-----+-----+-----+
Array:  |  a  |  1  |  c  |  2  |  e  |  3  |
        +-----+-----+-----+-----+-----+-----+
           ↑     ↑
          P1    P2

P1 = 0
P2 = 1
len = 6
```

![Screenshot_20261213_121429.png](https://assets.leetcode.com/users/images/b74d6605-1e3f-4a4d-9466-3f883a145b9a_1797144593.8069358.png)


### Iteration 1

```text
Character = s[0] = 'a'
Digit     = s[1] = 1

shift('a', 1)

= 97 + 1
= 98
= 'b'
```


Replace `1` with `b` and move both pointers.

![Screenshot_20261213_121530.png](https://assets.leetcode.com/users/images/89c4dd6b-a8be-4beb-9367-d812d73ac9fb_1797144406.701321.png)


```text
        +-----+-----+-----+-----+-----+-----+
        |  a  |  b  |  c  |  2  |  e  |  3  |
        +-----+-----+-----+-----+-----+-----+
                       ↑     ↑
                      P1    P2

P1 = 2
P2 = 3
```

### Iteration 2

```text
Character = s[2] = 'c'
Digit     = s[3] = 2

shift('c', 2)

= 99 + 2
= 101
= 'e'
```


Replace `2` with `e` and move both pointers.

```text
        +-----+-----+-----+-----+-----+-----+
        |  a  |  b  |  c  |  e  |  e  |  3  |
        +-----+-----+-----+-----+-----+-----+
                                   ↑     ↑
                                  P1    P2

P1 = 4
P2 = 5
```

### Iteration 3

```text
Character = s[4] = 'e'
Digit     = s[5] = 3

shift('e', 3)

= 101 + 3
= 104
= 'h'
```

Replace `3` with `h`.

```text
        +-----+-----+-----+-----+-----+-----+
        |  a  |  b  |  c  |  e  |  e  |  h  |
        +-----+-----+-----+-----+-----+-----+

P1 = 6
P2 = 7
```

Now check the loop condition.

```text
P2 < len

7 < 6 → false
```

The loop stops.

### Dry Run Summary

| Iteration | P1 | P2 | Operation | Updated String |
|-----------|----|----|-----------|----------------|
| Initial   | 0  | 1  | —         | a1c2e3         |
| 1         | 0  | 1  | a + 1 = b | abc2e3         |
| 2         | 2  | 3  | c + 2 = e | abcee3         |
| 3         | 4  | 5  | e + 3 = h | abceeh         |

### Final Output

```text
"abceeh"
```

---

## Important Concept — JavaScript Type Conversion

One common mistake that we can make while solving this problem is passing the digit directly to the `shift()` function.

```javascript
s[P2] = shift(s[P1], s[P2]);
```

Why is this incorrect?

After using `split()`, every element inside the array is a string.

```javascript
let s = "a1".split("");

console.log(typeof s[0]); // "string"
console.log(typeof s[1]); // "string"
```

Therefore, when we perform the addition:

```javascript
97 + "1"; // "971"
```

JavaScript joins both values instead of adding them.

This is called **String Concatenation**.

To fix this problem, we convert the digit into a number using `Number()`.

```javascript
97 + Number("1"); // 98
```

### Incorrect vs Correct

```javascript
// Incorrect
shift("a", "1");

// Correct
shift("a", Number("1"));
```

This is why we use:

```javascript
s[P2] = shift(s[P1], Number(s[P2]));
```

---

## Why Does This Approach Work?

The problem already guarantees that every digit is present at an odd index and its previous character is present at an even index.

By placing two pointers at indices `0` and `1`, we can process the first character-digit pair.

After processing each pair, we move both pointers by two positions to reach the next pair.

This ensures that:

- Every digit is replaced exactly once.
- Original characters remain unchanged.
- No character-digit pair is skipped.
- No unnecessary comparisons are performed.
- If the string ends with a character, it remains unchanged.

Therefore, we can solve the entire problem in a single traversal of the pairs.

---

## Complexity

Let `n` be the length of the input string.

### Time Complexity: O(n)

There are three main operations:

| Operation | Complexity |
|-----------|------------|
| Convert string into an array | O(n) |
| Process character-digit pairs | O(n/2) |
| Convert array back into a string | O(n) |

```text
Total = O(n) + O(n/2) + O(n)

      = O(n)
```

Although we move both pointers by two positions, we ignore constant factors in Big-O notation.

Therefore, the final time complexity is **O(n)**.

### Space Complexity: O(n)

We create an additional array using `split()` to modify the characters.

The array requires `O(n)` space.

The pointers and other temporary variables require only `O(1)` space.

Therefore, the overall auxiliary space complexity is **O(n)**.

---

## Code

```javascript
/**
 * @param {string} s
 * @return {string}
 */

function shift(char, n) {
    return String.fromCharCode(char.charCodeAt(0) + n);
}

var replaceDigits = function (s) {

    // Convert the string into a mutable array
    s = s.split("");

    // Initialize two pointers
    let P1 = 0;
    let P2 = 1;

    let len = s.length;

    while (P2 < len) {

        // Replace the digit with the shifted character
        s[P2] = shift(s[P1], Number(s[P2]));

        // Move to the next character-digit pair
        P2 += 2;
        P1 += 2;
    }

    // Convert the array back into a string
    return s.join("");
};
```

---

## Edge Cases

| Input | Output | Explanation |
|-------|--------|-------------|
| `"a"` | `"a"` | No digit is present |
| `"a0"` | `"aa"` | Shifting by zero keeps the character unchanged |
| `"a1"` | `"ab"` | Only one character-digit pair |
| `"a9"` | `"aj"` | Maximum single-digit shift |
| `"a1b"` | `"abb"` | The last character remains unchanged |
| `"a1b2c3"` | `"abbccf"` | Multiple character-digit pairs |

---

## Interview Explanation

Since characters are present at even indices and digits are present at odd indices, I use two pointers to process each character-digit pair.

The first pointer points to the character, and the second pointer points to the digit.

I convert the character into its numeric code using `charCodeAt()`, add the digit, and convert the result back into a character using `String.fromCharCode()`.

After replacing the digit, I move both pointers by two positions.

This allows me to process all the digits in linear time.

- Time Complexity: O(n)
- Space Complexity: O(n)

---

## Key Takeaways

- Look for patterns in the input before choosing an approach.
- Two pointers can also be used to process alternating elements.
- Pointers do not always have to move one position at a time.
- JavaScript strings are immutable.
- `charCodeAt()` converts a character into its numeric code.
- `String.fromCharCode()` converts a numeric code into a character.
- Always convert string digits into numbers before performing arithmetic.

