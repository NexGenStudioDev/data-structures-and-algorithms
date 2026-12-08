[Problem statement](../Question.md)

[JavaScript implementation](../code/index.js)


# Intuition

We are given a string `input` representing a hierarchical file system containing files and directories.

Our task is to return the **length of the longest absolute path to any file** in the file system.

If the file system does not contain any files, we return `0`.

## Understanding the Problem

Consider the following input:

```javascript
input = "dir\n\tsubdir1\n\tsubdir2\n\t\tfile.ext"
```

The input represents the following file system:

```text
dir
├── subdir1
└── subdir2
    └── file.ext
```

The absolute path to `file.ext` is:

```text
dir/subdir2/file.ext
```

The total length of this path is:

```text
dir       = 3
/         = 1
subdir2   = 7
/         = 1
file.ext  = 8
----------------
Total     = 20
```

Therefore, the required output is `20`.

Notice that we do not need to return the actual path. We only need to return its length.

This is an important observation because we can store the lengths of paths instead of constructing and storing complete path strings.

---

## Understanding Special Characters

The input string uses special characters to represent the structure of the file system.

| Character | Meaning | Purpose |
|---|---|---|
| `\n` | Newline | Separates file and directory entries |
| `\t` | Tab | Represents the nesting depth |
| `.` | Dot | Identifies a file |
| `/` | Forward slash | Separates names in an absolute path |

For example:

```text
dir
    subdir1
        file1.ext
    subdir2
        subsubdir2
            file2.ext
```

The number of leading tabs determines the depth of each entry.

| Name | Number of Tabs | Depth |
|---|---:|---:|
| dir | 0 | 0 |
| subdir1 | 1 | 1 |
| file1.ext | 2 | 2 |
| subdir2 | 1 | 1 |
| subsubdir2 | 2 | 2 |
| file2.ext | 3 | 3 |

---

## Key Observations

After understanding the structure of the file system, we can identify several important observations:

1. Every newline represents a new file or directory entry.
2. The number of leading tabs determines the depth of the current entry.
3. A name containing a dot (`.`) represents a file.
4. A name without a dot represents a directory.
5. Every directory contributes its name length and one additional character for the `/` separator when constructing a descendant's path.
6. Only paths ending at a file should be considered when calculating the maximum length.
7. When we move back to a shallower directory, previously visited deeper directories should no longer contribute to the current path.
8. We only need to maintain path lengths instead of storing complete path strings.

---

## Why Do We Need a Stack?

A file system follows a hierarchical structure.

When we enter a directory, we move deeper into the hierarchy.

When we finish exploring a directory and move to another directory at the same or a shallower level, we need to remove directories that are no longer part of the current path.

Consider the following structure:

```text
dir
├── subdir1
│   └── subsubdir1
└── subdir2
    └── file.ext
```

While exploring `subsubdir1`, our current directory path is:

```text
dir/subdir1/subsubdir1/
```

However, when we move to `subdir2`, the previous directories `subdir1` and `subsubdir1` must be removed from the active path.

```text
Before:

dir/subdir1/subsubdir1/

After:

dir/subdir2/
```

This behavior follows the **Last In, First Out (LIFO)** principle.

The most recently visited directory must be removed first when moving back to a shallower level.

A stack is therefore an appropriate data structure for maintaining the currently active directory path.

---

## Stack Operations

A stack supports three important operations:

| Operation | Purpose |
|---|---|
| Push | Add a directory's cumulative path length |
| Pop | Remove a directory that is no longer part of the current path |
| Peek | Access the cumulative length of the parent directory path |

Instead of storing directory names, we will store their cumulative path lengths.

---

## Why Store Cumulative Path Lengths?

Suppose the current directory structure is:

```text
dir
└── subdir2
    └── subsubdir2
        └── file2.ext
```

We could maintain the complete path as a string:

```text
dir/subdir2/subsubdir2/file2.ext
```

However, constructing complete path strings repeatedly would require unnecessary work.

Instead, we can store cumulative path lengths:

```text
dir/

Length = 3 + 1 = 4
```

```text
dir/subdir2/

Length = 4 + 7 + 1 = 12
```

```text
dir/subdir2/subsubdir2/

Length = 12 + 10 + 1 = 23
```

When we encounter `file2.ext`:

```text
File length = 9

Absolute path length = 23 + 9

Absolute path length = 32
```

The stack stores:

```text
Index     Cumulative Length

  0              0
  1              4
  2             12
  3             23
```

Stack visualization:

```text
          TOP
       ┌──────┐
       │  23  │  dir/subdir2/subsubdir2/
       ├──────┤
       │  12  │  dir/subdir2/
       ├──────┤
       │   4  │  dir/
       ├──────┤
       │   0  │  Virtual root
       └──────┘
         BOTTOM
```

We do not need to sum all the stack elements.

The top element already contains the cumulative length of the entire active directory path, including its trailing slash.

Therefore, we can calculate the length of the current absolute path in constant time.

---

# Approach

We will traverse the file system entries from top to bottom and maintain a stack containing cumulative directory path lengths.

Whenever we encounter a file, we calculate its absolute path length and update the maximum length.

Whenever we encounter a directory, we calculate its cumulative path length and push it onto the stack.

Whenever the depth decreases, we remove unnecessary directory paths from the stack.

---

## Step 1: Split the Input String

```javascript
let arr = input.split('\n');
```

The input contains multiple file and directory entries separated by newline characters.

Using `split('\n')`, we convert the input string into an array of individual entries.

For example:

```javascript
input = "dir\n\tsubdir1\n\tsubdir2\n\t\tfile.ext";
```

After splitting:

```javascript
arr = [
    "dir",
    "\tsubdir1",
    "\tsubdir2",
    "\t\tfile.ext"
];
```

Visual representation:

```text
Index 0 → "dir"

Index 1 → "\tsubdir1"

Index 2 → "\tsubdir2"

Index 3 → "\t\tfile.ext"
```

Each array element represents one file or directory.

The leading tab characters are preserved because we need them to determine the nesting depth.

---

## Step 2: Initialize the Stack and Maximum Length

```javascript
let stack = [0];
let count = 0;
```

### Why Do We Initialize the Stack With 0?

The value `0` represents a virtual root with an empty path.

```text
       ┌─────┐
       │  0  │  Virtual root
       └─────┘
```

A root-level file or directory does not have a parent directory path.

Therefore, its parent path length is `0`.

For example:

```text
file.txt
```

Its absolute path length is:

```text
0 + 8 = 8
```

Initializing the stack with `0` also ensures that the stack always contains a valid base value when processing root-level entries.

Without this initial value, accessing the top of an empty stack could return `undefined`.

---

### What Does count Represent?

```javascript
let count = 0;
```

The variable `count` stores the maximum absolute file path length encountered so far.

Initially, we have not encountered any files.

Therefore:

```text
count = 0
```

We update it only when processing a file.

If there are no files in the entire file system, it remains `0`.

---

## Step 3: Traverse Every Entry

```javascript
for (let i = 0; i < arr.length; i++) {
```

We process every file and directory entry in the order in which it appears in the input.

For example:

```text
i = 0 → dir

i = 1 → subdir1

i = 2 → subdir2

i = 3 → file.ext
```

During each iteration, we need to determine:

- The depth of the current entry.
- The actual length of its name.
- Its parent directory path length.
- Whether it is a file or directory.

---

## Step 4: Calculate the Depth

```javascript
let depth = 0;

while (arr[i][depth] === '\t') {
    depth++;
}
```

The number of leading tab characters indicates how deeply the current entry is nested.

We initialize `depth` to `0` for every new entry.

Then, we count consecutive tab characters starting from the beginning of the string.

### Example 1: Root-Level Directory

```javascript
arr[i] = "dir";
```

Character representation:

```text
Index:      0     1     2

Character: [d]   [i]   [r]
            ↑
          depth
```

The first character is not a tab.

Therefore, the while loop does not execute.

```text
depth = 0
```

---

### Example 2: Directory at Depth 1

```javascript
arr[i] = "\tsubdir1";
```

Character representation:

```text
Index:      0     1    2    3    4    5    6    7

Character: [\t]  [s]  [u]  [b]  [d]  [i]  [r]  [1]
             ↑
           depth
```

Initially:

```text
depth = 0
```

The character at index 0 is a tab.

Therefore:

```text
depth = 1
```

The character at index 1 is `s`, not a tab.

The loop stops.

Final depth:

```text
depth = 1
```

---

### Example 3: File at Depth 2

```javascript
arr[i] = "\t\tfile.ext";
```

Character representation:

```text
Index:      0     1     2    3    4    5    6    7    8    9

Character: [\t]  [\t]  [f]  [i]  [l]  [e]  [.]  [e]  [x]  [t]
             ↑
           depth
```

Execution:

| depth | Current Character | Action |
|---|---|---|
| 0 | `\t` | Increment depth |
| 1 | `\t` | Increment depth |
| 2 | `f` | Stop |

Therefore:

```text
depth = 2
```

---

## Step 5: Calculate the Actual Name Length

```javascript
let len = arr[i].length - depth;
```

The string length includes the leading tab characters.

However, tabs only represent nesting information and are not part of the actual file or directory name.

Therefore, we subtract the number of leading tabs from the total string length.

### Example

```javascript
arr[i] = "\t\tfile.ext";
```

```text
Total string length = 10

Number of tabs = 2

Actual file name length = 10 - 2

Actual file name length = 8
```

Visual representation:

```text
┌────┬────┬───┬───┬───┬───┬───┬───┬───┬───┐
│ \t │ \t │ f │ i │ l │ e │ . │ e │ x │ t │
└────┴────┴───┴───┴───┴───┴───┴───┴───┴───┘
 └───────┘ └───────────────────────────────┘
   Depth             Actual Name
     2                    8
```

Therefore:

```javascript
len = arr[i].length - depth;
```

---

## Step 6: Remove Unnecessary Directory Paths

```javascript
while (stack.length > depth + 1) {
    stack.pop();
}
```

This is one of the most important parts of the algorithm.

The stack should contain only the directory paths that are ancestors of the current entry.

When we move from a deeper directory to a shallower directory, the previously visited deeper directories must be removed.

---

### Why Do We Use depth + 1?

Our stack contains an additional initial value, `0`, representing the virtual root.

Therefore, before processing an entry at a particular depth, the required stack size is:

```text
Required stack size = depth + 1
```

| Current Entry Depth | Required Stack Size |
|---|---:|
| 0 | 1 |
| 1 | 2 |
| 2 | 3 |
| 3 | 4 |
| d | d + 1 |

For example, if the current entry is at depth 2, it must have two ancestor directories.

The stack should contain:

```text
[0, parentPath1, parentPath2]
```

Therefore:

```text
stack.length = 3

depth + 1 = 2 + 1 = 3
```

---

### Understanding Stack Backtracking

Consider the following file system:

```text
dir
├── subdir1
│   └── subsubdir1
└── subdir2
```

Suppose we have already processed:

```text
dir/subdir1/subsubdir1/
```

The stack contains:

```text
stack = [0, 4, 12, 23]
```

Visualization:

```text
          TOP
       ┌──────┐
       │  23  │  subsubdir1
       ├──────┤
       │  12  │  subdir1
       ├──────┤
       │   4  │  dir
       ├──────┤
       │   0  │  Virtual root
       └──────┘
```

Now we encounter:

```text
subdir2
```

Its depth is `1`.

Therefore, the required stack size is:

```text
depth + 1 = 2
```

#### First Pop

```text
stack.length = 4

4 > 2 → true
```

Remove `23`.

```text
stack = [0, 4, 12]
```

#### Second Pop

```text
stack.length = 3

3 > 2 → true
```

Remove `12`.

```text
stack = [0, 4]
```

#### Stop

```text
stack.length = 2

2 > 2 → false
```

The stack now contains only the valid parent directory path.

```text
       ┌─────┐
       │  4  │  dir/
       ├─────┤
       │  0  │  Virtual root
       └─────┘
```

Now we can correctly calculate the path length of `subdir2`.

---

### Why Use a While Loop Instead of an If Statement?

Sometimes we may move back multiple directory levels at once.

For example:

```text
dir
├── folder1
│   └── folder2
│       └── folder3
└── folder4
```

When moving from `folder3` to `folder4`, multiple previous directory paths must be removed.

An `if` statement would remove only one element.

A `while` loop continues removing elements until the stack reaches the correct depth.

---

## Step 7: Calculate the Current Absolute Path Length

```javascript
let currentLength = stack[stack.length - 1] + len;
```

The expression:

```javascript
stack[stack.length - 1]
```

returns the top element of the stack.

The top element represents the cumulative length of the parent directory path, including its trailing slash.

We add the actual name length of the current entry to it.

### Formula

$$
\text{currentLength}
=
\text{parentPathLength}
+
\text{currentNameLength}
$$

### Example

Suppose we are processing:

```text
dir/subdir2/file.ext
```

The stack contains:

```text
stack = [0, 4, 12]
```

Here:

```text
4  = length of "dir/"

12 = length of "dir/subdir2/"
```

The current file name is:

```text
file.ext
```

Its length is `8`.

Therefore:

```text
currentLength = stack[stack.length - 1] + len

              = stack[3 - 1] + 8

              = stack[2] + 8

              = 12 + 8

              = 20
```

The absolute file path length is `20`.

---

## Step 8: Check Whether the Current Entry Is a File

```javascript
if (arr[i].includes('.')) {
```

According to the problem statement:

- Directory names do not contain a dot.
- File names follow the `name.extension` format.

Therefore, we can identify a file by checking whether its name contains a dot.

Examples:

| Name | Contains Dot? | Type |
|---|---|---|
| dir | No | Directory |
| subdir1 | No | Directory |
| documents | No | Directory |
| file.txt | Yes | File |
| index.js | Yes | File |
| main.cpp | Yes | File |

This classification is valid because of the given input constraints.

---

## Step 9: Update the Maximum File Path Length

```javascript
count = Math.max(count, currentLength);
```

If the current entry is a file, we compare its absolute path length with the longest file path length found so far.

For example:

```text
Previous maximum = 21

Current file path length = 32
```

After executing:

```javascript
count = Math.max(21, 32);
```

We get:

```text
count = 32
```

We do not push file path lengths onto the stack because files cannot contain child entries.

Only directories can act as parents of other files and directories.

---

## Step 10: Push Directory Path Length Onto the Stack

```javascript
else {
    stack.push(currentLength + 1);
}
```

If the current entry does not contain a dot, it represents a directory.

We push its cumulative path length onto the stack.

### Why Do We Add 1?

The extra `1` represents the `/` separator that will be required between the directory and its child.

For example:

```text
Directory name = dir

Name length = 3
```

When accessing a child of this directory, the path begins with:

```text
dir/
```

Therefore:

```text
Path prefix length = 3 + 1 = 4
```

We store `4`, not `3`.

### Visual Representation

```text
Directory:

       d     i     r     /
     ┌─────┬─────┬─────┬─────┐
     │  d  │  i  │  r  │  /  │
     └─────┴─────┴─────┴─────┘
        1     1     1     1

Total length = 4
```

This ensures that all required separators are already included when we process descendant files.

---

### Why Don't We Add 1 for Files?

A valid absolute file path does not contain a trailing slash.

Correct:

```text
dir/subdir2/file.ext
```

Incorrect:

```text
dir/subdir2/file.ext/
```

Therefore:

- Directory: Store `currentLength + 1`.
- File: Use `currentLength` directly.

---

## Step 11: Return the Maximum Length

```javascript
return count;
```

After processing all file and directory entries, `count` contains the length of the longest absolute path ending at a file.

If the file system contains only directories, `count` remains `0`.

Therefore, no additional condition is required.

---

# Algorithm Flow

```text
                    START
                      |
                      v
              Split input by \n
                      |
                      v
                 stack = [0]
                 count = 0
                      |
                      v
              Process next entry
                      |
                      v
             Count leading tabs
                      |
                      v
             Calculate name length
                      |
                      v
          Is stack.length > depth + 1?
                 /             \
               Yes              No
                |                |
                v                |
           stack.pop()           |
                |                |
                +--> Recheck     |
                                 v
                   Calculate currentLength
                                 |
                                 v
                    Does name contain "."?
                       /                 \
                     Yes                  No
                      |                    |
                      v                    v
                Update count          Push currentLength
                using Math.max()             + 1
                      |                    |
                      +---------+----------+
                                |
                                v
                       More entries left?
                         /            \
                       Yes             No
                        |               |
                        v               v
                  Next entry       Return count
                                        |
                                        v
                                       END
```

---

# Detailed Dry Run

## Example 1

### Input

```javascript
input = "dir\n\tsubdir1\n\tsubdir2\n\t\tfile.ext";
```

### Expected Output

```text
20
```

### File System

```text
dir
├── subdir1
└── subdir2
    └── file.ext
```

---

## Initial State

After splitting the input:

```javascript
arr = [
    "dir",
    "\tsubdir1",
    "\tsubdir2",
    "\t\tfile.ext"
];
```

Initialize:

```text
stack = [0]

count = 0
```

Stack:

```text
       ┌─────┐
       │  0  │
       └─────┘
```

---

## Iteration 1: i = 0

Current entry:

```javascript
arr[0] = "dir";
```

### Step 1: Calculate Depth

There are no leading tab characters.

```text
depth = 0
```

### Step 2: Calculate Name Length

```text
len = 3 - 0

len = 3
```

### Step 3: Check Stack Size

```text
stack = [0]

stack.length = 1

depth + 1 = 1

1 > 1 → false
```

No element is removed.

### Step 4: Calculate Current Length

```text
currentLength = 0 + 3

currentLength = 3
```

### Step 5: Identify Entry Type

```text
"dir" does not contain a dot.

Type = Directory
```

Push the cumulative length including `/`.

```text
stack.push(3 + 1)

stack.push(4)
```

### Updated State

```text
stack = [0, 4]

count = 0
```

Stack visualization:

```text
       ┌─────┐
       │  4  │  dir/
       ├─────┤
       │  0  │
       └─────┘
```

---

## Iteration 2: i = 1

Current entry:

```javascript
arr[1] = "\tsubdir1";
```

### Step 1: Calculate Depth

There is one leading tab.

```text
depth = 1
```

### Step 2: Calculate Name Length

```text
Total string length = 8

len = 8 - 1

len = 7
```

### Step 3: Check Stack Size

```text
stack = [0, 4]

stack.length = 2

depth + 1 = 2

2 > 2 → false
```

No pop is required.

### Step 4: Calculate Current Length

```text
currentLength = 4 + 7

currentLength = 11
```

The corresponding path is:

```text
dir/subdir1
```

### Step 5: Identify Entry Type

`subdir1` is a directory.

```text
stack.push(11 + 1)

stack.push(12)
```

### Updated State

```text
stack = [0, 4, 12]

count = 0
```

Stack visualization:

```text
       ┌──────┐
       │  12  │  dir/subdir1/
       ├──────┤
       │   4  │  dir/
       ├──────┤
       │   0  │
       └──────┘
```

---

## Iteration 3: i = 2

Current entry:

```javascript
arr[2] = "\tsubdir2";
```

### Step 1: Calculate Depth

```text
depth = 1
```

### Step 2: Calculate Name Length

```text
len = 8 - 1

len = 7
```

### Step 3: Remove the Previous Directory

Before processing:

```text
stack = [0, 4, 12]

stack.length = 3

depth + 1 = 2
```

Check:

```text
3 > 2 → true
```

Execute:

```javascript
stack.pop();
```

Stack before and after:

```text
Before Pop                 After Pop

┌──────┐
│  12  │  subdir1/          Removed
├──────┤                    ┌─────┐
│   4  │  dir/              │  4  │
├──────┤                    ├─────┤
│   0  │                    │  0  │
└──────┘                    └─────┘
```

Now:

```text
stack = [0, 4]
```

Check again:

```text
2 > 2 → false
```

The previous sibling directory has been removed.

### Step 4: Calculate Current Length

```text
currentLength = 4 + 7

currentLength = 11
```

### Step 5: Identify Entry Type

`subdir2` is a directory.

```text
stack.push(11 + 1)

stack.push(12)
```

### Updated State

```text
stack = [0, 4, 12]

count = 0
```

Although the stack values look identical to the previous iteration, the top value now represents a different directory path.

```text
Previously: dir/subdir1/

Currently:  dir/subdir2/
```

---

## Iteration 4: i = 3

Current entry:

```javascript
arr[3] = "\t\tfile.ext";
```

### Step 1: Calculate Depth

There are two leading tabs.

```text
depth = 2
```

### Step 2: Calculate Name Length

```text
Total string length = 10

len = 10 - 2

len = 8
```

### Step 3: Check Stack Size

```text
stack = [0, 4, 12]

stack.length = 3

depth + 1 = 3

3 > 3 → false
```

No pop is required.

### Step 4: Calculate Current Length

```text
currentLength = 12 + 8

currentLength = 20
```

Path visualization:

```text
dir/       subdir2/       file.ext
 4      +      8      +      8

              = 20
```

### Step 5: Identify Entry Type

The name contains a dot.

```text
Type = File
```

Update the maximum length:

```text
count = Math.max(0, 20)

count = 20
```

Since the current entry is a file, we do not push anything onto the stack.

### Updated State

```text
stack = [0, 4, 12]

count = 20
```

---

## Complete Dry Run Table

| i | Entry | Depth | len | Stack After Pop | currentLength | Operation | Final Stack | count |
|---|---|---:|---:|---|---:|---|---|---:|
| 0 | dir | 0 | 3 | [0] | 3 | Push 4 | [0,4] | 0 |
| 1 | subdir1 | 1 | 7 | [0,4] | 11 | Push 12 | [0,4,12] | 0 |
| 2 | subdir2 | 1 | 7 | [0,4] | 11 | Push 12 | [0,4,12] | 0 |
| 3 | file.ext | 2 | 8 | [0,4,12] | 20 | Update max | [0,4,12] | 20 |

### Final Output

```javascript
return count;
```

```text
20
```

---

# Detailed Dry Run — Example 2

### Input

```javascript
input = "dir\n\tsubdir1\n\t\tfile1.ext\n\t\tsubsubdir1\n\tsubdir2\n\t\tsubsubdir2\n\t\t\tfile2.ext";
```

### File System

```text
dir
├── subdir1
│   ├── file1.ext
│   └── subsubdir1
│
└── subdir2
    └── subsubdir2
        └── file2.ext
```

There are two files:

```text
dir/subdir1/file1.ext

dir/subdir2/subsubdir2/file2.ext
```

### Initial State

```text
stack = [0]

count = 0
```

---

## Iteration 1: dir

```text
depth = 0
len = 3

currentLength = 0 + 3 = 3

Directory → Push 3 + 1 = 4

stack = [0, 4]

count = 0
```

---

## Iteration 2: subdir1

```text
depth = 1
len = 7

currentLength = 4 + 7 = 11

Directory → Push 11 + 1 = 12

stack = [0, 4, 12]

count = 0
```

---

## Iteration 3: file1.ext

```text
depth = 2
len = 9

currentLength = 12 + 9 = 21

File → Update maximum

count = Math.max(0, 21)

count = 21

stack = [0, 4, 12]
```

The first absolute file path is:

```text
dir/subdir1/file1.ext
```

Length:

```text
3 + 1 + 7 + 1 + 9 = 21
```

---

## Iteration 4: subsubdir1

```text
depth = 2
len = 10

currentLength = 12 + 10 = 22

Directory → Push 22 + 1 = 23

stack = [0, 4, 12, 23]

count = 21
```

The current directory path is:

```text
dir/subdir1/subsubdir1/
```

---

## Iteration 5: subdir2

```text
depth = 1
len = 7
```

The stack currently contains:

```text
[0, 4, 12, 23]
```

Required stack size:

```text
depth + 1 = 2
```

Remove unnecessary directory paths:

```text
[0, 4, 12, 23]
              ↑
             Pop

[0, 4, 12]
        ↑
       Pop

[0, 4]
```

Now:

```text
currentLength = 4 + 7 = 11

Directory → Push 12

stack = [0, 4, 12]

count = 21
```

The active directory path has changed from:

```text
dir/subdir1/subsubdir1/
```

To:

```text
dir/subdir2/
```

---

## Iteration 6: subsubdir2

```text
depth = 2
len = 10

currentLength = 12 + 10 = 22

Directory → Push 23

stack = [0, 4, 12, 23]

count = 21
```

---

## Iteration 7: file2.ext

```text
depth = 3
len = 9

currentLength = 23 + 9 = 32
```

Since the current entry is a file:

```text
count = Math.max(21, 32)

count = 32
```

The stack remains unchanged.

```text
stack = [0, 4, 12, 23]
```

---

## Complete Execution Table

| Entry | Depth | len | Stack After Pop | Current Length | Final Stack | Maximum |
|---|---:|---:|---|---:|---|---:|
| dir | 0 | 3 | [0] | 3 | [0,4] | 0 |
| subdir1 | 1 | 7 | [0,4] | 11 | [0,4,12] | 0 |
| file1.ext | 2 | 9 | [0,4,12] | 21 | [0,4,12] | 21 |
| subsubdir1 | 2 | 10 | [0,4,12] | 22 | [0,4,12,23] | 21 |
| subdir2 | 1 | 7 | [0,4] | 11 | [0,4,12] | 21 |
| subsubdir2 | 2 | 10 | [0,4,12] | 22 | [0,4,12,23] | 21 |
| file2.ext | 3 | 9 | [0,4,12,23] | 32 | [0,4,12,23] | 32 |

### Comparing Both File Paths

| Absolute File Path | Length |
|---|---:|
| dir/subdir1/file1.ext | 21 |
| dir/subdir2/subsubdir2/file2.ext | 32 |

### Final Output

```text
32
```

---

# Why Does This Approach Work?

The correctness of the algorithm depends on maintaining a stack invariant.

## Stack Invariant

After removing unnecessary directory paths and before processing the current entry, the stack contains the cumulative path lengths of all ancestors of the current entry, along with the initial virtual root value.

Therefore, the top of the stack represents the length of the complete parent directory path, including its trailing slash.

For an entry at depth `d`:

```text
stack.length = d + 1
```

The current absolute path length can therefore be calculated as:

$$
L = \text{stack.top()} + \text{nameLength}
$$

---

## Base Case

Initially:

```text
stack = [0]
```

A root-level entry has depth `0`.

Its parent path length is `0`.

Therefore, its absolute path length is simply its name length.

The invariant holds.

---

## Case 1: Current Entry Is a Directory

Suppose the current entry has an absolute path length of `L`.

We push:

```text
L + 1
```

The additional `1` represents the separator `/`.

This prepares the correct cumulative parent path length for any child of the current directory.

Therefore, the stack invariant is preserved when processing descendant entries.

---

## Case 2: Current Entry Is a File

The current absolute file path length is correctly calculated using the parent path length and the current file name length.

We compare this value with the maximum length encountered so far.

Since a file cannot contain children, there is no need to push it onto the stack.

Therefore, the stack remains valid.

---

## Case 3: Moving to a Shallower Level

When the current depth decreases, the stack may contain directories that are no longer ancestors of the current entry.

The while loop removes these directories until:

```text
stack.length = depth + 1
```

At this point, only valid ancestors remain.

Therefore, the stack invariant is restored before calculating the current path length.

---

## Conclusion of Correctness

Every file is processed exactly once.

For every file, the algorithm correctly calculates its complete absolute path length.

The maximum length is updated whenever a longer file path is encountered.

Therefore, after processing the entire input, `count` contains the length of the longest absolute file path.

If no files exist, the maximum length remains `0`.

Hence, the algorithm always returns the correct answer for a valid input.

---

# Edge Cases

## Edge Case 1: Only One Directory

```javascript
input = "a";
```

File system:

```text
a
```

There are no files.

```text
Output: 0
```

---

## Edge Case 2: Only One Root-Level File

```javascript
input = "file.txt";
```

```text
depth = 0

len = 8

currentLength = 0 + 8 = 8
```

```text
Output: 8
```

The initial stack value `0` correctly handles root-level files.

---

## Edge Case 3: Multiple Nested Directories Without Files

```javascript
input = "dir\n\tsubdir1\n\t\tsubdir2";
```

File system:

```text
dir
└── subdir1
    └── subdir2
```

Although multiple directories are pushed onto the stack, no file is encountered.

```text
Output: 0
```

---

## Edge Case 4: Multiple Root-Level Files

```javascript
input = "a.txt\nlongfile.txt";
```

File system:

```text
Root
├── a.txt
└── longfile.txt
```

Path lengths:

```text
a.txt        = 5

longfile.txt = 12
```

```text
Output: 12
```

---

## Edge Case 5: Moving Back Multiple Directory Levels

```javascript
input = "dir\n\ta\n\t\tb\n\t\t\tfile.txt\n\tother.txt";
```

File system:

```text
dir
├── a
│   └── b
│       └── file.txt
└── other.txt
```

When processing `other.txt`, the stack must remove the paths of both `a` and `b`.

The while loop handles this backtracking automatically.

File paths:

```text
dir/a/b/file.txt = 16

dir/other.txt    = 13
```

```text
Output: 16
```

---

## Edge Case 6: Longest Path Is Not the Deepest Path

```javascript
input = "dir\n\tverylongfilename.txt\n\ta\n\t\tb\n\t\t\tc.txt";
```

File system:

```text
dir
├── verylongfilename.txt
└── a
    └── b
        └── c.txt
```

Path lengths:

```text
dir/verylongfilename.txt = 24

dir/a/b/c.txt = 13
```

Although `c.txt` is nested more deeply, the first file has a longer absolute path.

```text
Output: 24
```

The algorithm compares path lengths rather than directory depths.

---

## Edge Case 7: Names Containing Spaces

```javascript
input = "My Folder\n\tMy File.txt";
```

Absolute path:

```text
My Folder/My File.txt
```

Spaces are valid characters in file and directory names.

They must be included when calculating the path length.

```text
Output: 21
```

Our algorithm subtracts only the number of leading tabs, so spaces are preserved correctly.

---

# Common Mistakes

## Mistake 1: Splitting the Input Using Tabs

Incorrect:

```javascript
let arr = input.split('\t');
```

Tabs represent nesting depth, not individual file or directory entries.

Correct:

```javascript
let arr = input.split('\n');
```

---

## Mistake 2: Including Tabs in Name Length

Incorrect:

```javascript
let len = arr[i].length;
```

This includes the indentation characters.

Correct:

```javascript
let len = arr[i].length - depth;
```

---

## Mistake 3: Initializing an Empty Stack

Incorrect for this implementation:

```javascript
let stack = [];
```

The first entry would not have a valid parent path length.

Correct:

```javascript
let stack = [0];
```

---

## Mistake 4: Using Incorrect Stack Pop Condition

Incorrect:

```javascript
while (stack.length > depth) {
    stack.pop();
}
```

This ignores the initial virtual root value.

Correct:

```javascript
while (stack.length > depth + 1) {
    stack.pop();
}
```

---

## Mistake 5: Using If Instead of While

Incorrect:

```javascript
if (stack.length > depth + 1) {
    stack.pop();
}
```

This removes only one directory even when multiple levels need to be removed.

Correct:

```javascript
while (stack.length > depth + 1) {
    stack.pop();
}
```

---

## Mistake 6: Forgetting the Slash Separator

Incorrect:

```javascript
stack.push(currentLength);
```

This does not account for the `/` separating the directory from its child.

Correct:

```javascript
stack.push(currentLength + 1);
```

---

## Mistake 7: Pushing Files Onto the Stack

Files cannot contain children.

Pushing file lengths onto the active directory stack would violate the intended stack invariant.

Only directory paths should be pushed.

---

## Mistake 8: Updating the Maximum for Directories

The problem asks for the longest absolute path ending at a file.

A directory path must not be considered as a candidate.

Therefore, update the maximum only inside:

```javascript
if (arr[i].includes('.')) {
    count = Math.max(count, currentLength);
}
```

---

## Mistake 9: Comparing Depth Instead of Path Length

A deeply nested file does not necessarily have the longest absolute path.

The required answer depends on the total number of characters, including separators.

---

## Mistake 10: Removing Spaces From Names

Using methods such as `trim()` carelessly may remove valid spaces from file or directory names.

Only leading indentation tabs should be excluded from the name length.

---

# Complexity

Let:

- `N` = Total number of characters in the input string.
- `M` = Total number of file and directory entries.
- `D` = Maximum nesting depth of the file system.

---

## Time Complexity: O(N)

At first glance, the solution contains an outer loop and two inner while loops.

However, the total time complexity is linear, not quadratic.

Let's analyze each operation separately.

### 1. Splitting the Input

```javascript
let arr = input.split('\n');
```

Splitting the input requires processing the input characters.

Time complexity:

$$
O(N)
$$

### 2. Traversing All Entries

```javascript
for (let i = 0; i < arr.length; i++)
```

Every file or directory entry is processed once.

Time complexity:

$$
O(M)
$$

### 3. Counting Leading Tabs

```javascript
while (arr[i][depth] === '\t') {
    depth++;
}
```

Although this while loop is inside the outer loop, it only processes the leading tab characters of each entry.

Across the entire input, the total number of leading tabs cannot exceed `N`.

Therefore, the total time complexity of counting tabs is:

$$
O(N)
$$

### 4. Stack Push and Pop Operations

```javascript
while (stack.length > depth + 1) {
    stack.pop();
}
```

Each directory path is pushed onto the stack at most once.

Each pushed directory path can also be popped at most once.

For example:

```text
Push operations:

4 → 12 → 23

Pop operations:

23 → 12
```

Once a particular stack entry is removed, that same entry cannot be popped again.

Therefore, the total number of push and pop operations is bounded by the number of directory entries.

Total stack operation complexity:

$$
O(M)
$$

This is an example of **amortized analysis**.

An individual iteration may perform several pop operations, but across the complete execution, the total number of pop operations remains linear.

### 5. Checking for Files

```javascript
arr[i].includes('.')
```

In the worst case, this operation scans the characters of the current entry.

Since every entry is checked only once, the total number of characters scanned across all entries is at most proportional to `N`.

Time complexity:

$$
O(N)
$$

### Overall Time Complexity

$$
O(N) + O(M) + O(N) + O(M) + O(N)
$$

Since the number of entries cannot exceed the total number of characters:

$$
M \leq N
$$

Therefore:

$$
\boxed{O(N)}
$$

---

## Space Complexity: O(N)

The algorithm uses two primary data structures.

### 1. Split Array

```javascript
let arr = input.split('\n');
```

The array stores individual file and directory entries.

The total storage required by the entries and their array structure is:

$$
O(N)
$$

### 2. Stack

```javascript
let stack = [0];
```

The stack stores the cumulative lengths of active ancestor directory paths.

Its size depends on the maximum nesting depth of the file system.

The stack may contain the virtual root plus at most `D + 1` directory entries.

Therefore:

$$
O(D+1)
$$

Commonly expressed as O(D) for positive nesting depths.

### 3. Other Variables

```javascript
let count;
let depth;
let len;
let currentLength;
let i;
```

These variables require constant additional space.

$$
O(1)
$$

### Overall Space Complexity

$$
O(N) + O(D+1) + O(1)
$$

Since the maximum depth is bounded by the input size:

$$
\boxed{O(N)}
$$

### Space Complexity Summary

| Data Structure | Space Required |
|---|---|
| Split array | O(N) |
| Stack | O(D + 1) |
| Other variables | O(1) |
| Overall auxiliary space | O(N) |

---

# Code

```javascript []
/**
 * @param {string} input
 * @return {number}
 */

var lengthLongestPath = function (input) {

    // Split the input into individual file
    // and directory entries
    let arr = input.split('\n');

    // Stores cumulative directory path lengths
    // 0 represents the virtual root
    let stack = [0];

    // Stores the maximum absolute file path length
    let count = 0;

    // Process every file and directory
    for (let i = 0; i < arr.length; i++) {

        let depth = 0;

        // Count leading tabs to determine depth
        while (arr[i][depth] === '\t') {
            depth++;
        }

        // Calculate actual name length
        // without indentation tabs
        let len = arr[i].length - depth;

        // Remove directories that are no longer
        // ancestors of the current entry
        while (stack.length > depth + 1) {
            stack.pop();
        }

        // Calculate the current absolute path length
        let currentLength = stack[stack.length - 1] + len;

        // Check whether the current entry is a file
        if (arr[i].includes('.')) {

            // Update the longest absolute file path
            count = Math.max(count, currentLength);

        } else {

            // Store directory path length
            // Include 1 for the '/' separator
            stack.push(currentLength + 1);
        }
    }

    // Return the maximum absolute file path length
    return count;
};
```

---

# Can We Optimize This Approach Further?

Yes.

The current algorithm already achieves linear time complexity:

$$
O(N)
$$

Since the input may contain a file near the end of the string, we must inspect the input characters in the worst case.

Therefore, the time complexity is asymptotically optimal.

However, we can improve the auxiliary space usage.

Currently, we use:

```javascript
input.split('\n');
```

This creates an additional array containing all file and directory entries.

Instead, we could directly traverse the input string character by character while maintaining:

- The current nesting depth.
- The current name length.
- Whether the current name contains a dot.
- A stack of cumulative directory path lengths.

This would eliminate the need for the split array.

| Approach | Time Complexity | Auxiliary Space |
|---|---|---|
| Split + Stack | O(N) | O(N) |
| Direct Parsing + Stack | O(N) | O(D + 1) |

Here, `D` represents the maximum nesting depth.

The current implementation is easier to understand and remains efficient within the given problem constraints.

---

# Interview Takeaways

- Recognize hierarchical relationships in the input.
- Use a stack when processing nested structures.
- Count leading tabs to determine nesting depth.
- Store cumulative lengths instead of complete strings.
- Use stack backtracking when the nesting depth decreases.
- Maintain the correct relationship between stack size and current depth.
- Understand why directory paths include an additional slash.
- Update the maximum only when encountering files.
- Apply amortized analysis to understand nested stack operations.
- Distinguish the maximum nesting depth from the longest path length.

---

# Final Summary

The solution processes the file system one entry at a time.

For every entry:

1. Count the leading tabs to determine its depth.
2. Calculate the actual file or directory name length.
3. Remove unnecessary directory paths from the stack.
4. Retrieve the cumulative parent path length.
5. Calculate the current absolute path length.
6. Update the maximum if the current entry is a file.
7. Otherwise, push the directory path length including its slash separator.

By maintaining cumulative directory path lengths in a stack, we avoid constructing complete absolute path strings.

This allows us to solve the problem efficiently in linear time.

**Time Complexity:** O(N)

**Space Complexity:** O(N)

**Algorithm:** Stack + String Parsing + Cumulative Path Length

---

If you found this explanation helpful, consider upvoting the solution.

Happy Coding!
