
# [388. Longest Absolute File Path](https://leetcode.com/problems/longest-absolute-file-path/)

**Difficulty:** Medium\
**Topics:** String, Stack, Depth-First Search

---

## Problem Statement

Suppose we have a file system consisting of files and directories arranged in a hierarchical structure.

Each directory may contain multiple files, subdirectories, or both. A subdirectory may also contain additional files and directories.

You are given a string `input` representing the entire file system.

Your task is to find and return the **length of the longest absolute path to any file** present in the file system.

If the file system does not contain any files, return `0`.

---

## Understanding the File System

Consider the following hierarchical file system:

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

In this file system:

- `dir` is a directory at the root level.
- `dir` contains two subdirectories: `subdir1` and `subdir2`.
- `subdir1` contains a file named `file1.ext` and a directory named `subsubdir1`.
- `subdir2` contains another directory named `subsubdir2`.
- `subsubdir2` contains a file named `file2.ext`.

---

## Understanding the Input Format

The entire file system is represented using a single string containing special characters.

| Character | Name | Purpose |
|---|---|---|
| `\n` | Newline | Represents the beginning of a new file or directory entry |
| `\t` | Tab | Represents the nesting level of a file or directory |
| `.` | Dot | Separates a file name from its extension |
| `/` | Forward slash | Separates directories and files in an absolute path |

For better visualization, let `→` represent one tab character (`\t`).

The above file system can be represented as:

```text
dir
→ subdir1
→ → file1.ext
→ → subsubdir1
→ subdir2
→ → subsubdir2
→ → → file2.ext
```

The corresponding input string is:

```javascript
"dir\n\tsubdir1\n\t\tfile1.ext\n\t\tsubsubdir1\n\tsubdir2\n\t\tsubsubdir2\n\t\t\tfile2.ext"
```

---

## Understanding Directory Depth

The number of leading tab characters determines the depth of a file or directory within the file system.

| Number of Tabs | Depth | Meaning |
|---|---|---|
| 0 | Level 0 | Root-level entry |
| 1 | Level 1 | Entry inside a root-level directory |
| 2 | Level 2 | Entry inside a Level 1 directory |
| 3 | Level 3 | Entry inside a Level 2 directory |
| n | Level n | Entry nested n levels deep |

### Visual Representation

```text
Depth 0: dir
          │
Depth 1:  └── subdir2
               │
Depth 2:       └── subsubdir2
                    │
Depth 3:            └── file2.ext
```

A greater number of leading tab characters indicates a deeper nesting level.

---

## What Is an Absolute Path?

An absolute path represents the complete sequence of directories required to reach a specific file or directory, starting from the root level.

Each directory and file name in the path is separated by a forward slash (`/`).

For example:

```text
dir
 └── subdir2
      └── subsubdir2
           └── file2.ext
```

The absolute path to `file2.ext` is:

```text
dir/subdir2/subsubdir2/file2.ext
```

The length of an absolute path includes:

- All characters in the directory names.
- All characters in the file name.
- The dot and file extension.
- All forward slash (`/`) separators.
- Any spaces or digits present in the names.

The newline and tab characters used to represent the file system are not included in the absolute path length.

Do not include an additional leading or trailing forward slash.

---

## Difference Between Files and Directories

### Directory

A directory name consists of English letters, digits, and/or spaces.

Examples:

```text
dir
documents
subdir1
My Projects
Folder 2026
```

### File

A file name follows the format:

```text
name.extension
```

Both the name and extension consist of English letters, digits, and/or spaces.

Examples:

```text
file.txt
index.js
main.cpp
report.pdf
image.png
```

A directory may contain other files or directories, but a file cannot contain additional entries.

---

## Required Output

Return an integer representing the maximum length among all absolute paths that end at a file.

For example, suppose the file system contains the following absolute file paths:

```text
dir/subdir1/file1.ext

dir/subdir2/subsubdir2/file2.ext
```

The second path is longer than the first path.

Therefore, return the length of the second path.

If no files exist in the file system, return `0`, regardless of the number or depth of directories.

---

## Example 1

**Input:**

```javascript
input = "dir\n\tsubdir1\n\tsubdir2\n\t\tfile.ext"
```

**Output:**

```text
20
```

**Explanation:**

The input represents the following file system:

```text
dir
├── subdir1
└── subdir2
    └── file.ext
```

There is only one file in the file system.

Its absolute path is:

```text
dir/subdir2/file.ext
```

### Path Length

| Component | Length |
|---|---:|
| dir | 3 |
| / | 1 |
| subdir2 | 7 |
| / | 1 |
| file.ext | 8 |
| Total | 20 |

Therefore, the longest absolute file path has a length of `20`.

---

## Example 2

**Input:**

```javascript
input = "dir\n\tsubdir1\n\t\tfile1.ext\n\t\tsubsubdir1\n\tsubdir2\n\t\tsubsubdir2\n\t\t\tfile2.ext"
```

**Output:**

```text
32
```

**Explanation:**

The input represents the following file system:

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

There are two files in the file system.

### Absolute Path 1

```text
dir/subdir1/file1.ext
```

Length:

```text
3 + 1 + 7 + 1 + 9 = 21
```

### Absolute Path 2

```text
dir/subdir2/subsubdir2/file2.ext
```

Length:

```text
3 + 1 + 7 + 1 + 10 + 1 + 9 = 32
```

Comparing both absolute paths:

| File | Absolute Path Length |
|---|---:|
| file1.ext | 21 |
| file2.ext | 32 |

Since `32` is greater than `21`, the required output is `32`.

---

## Example 3

**Input:**

```javascript
input = "a"
```

**Output:**

```text
0
```

**Explanation:**

The file system contains only a single directory named `a`.

```text
a/
```

There are no files in the file system.

Since we need the longest absolute path to a file, the output is `0`.

---

## Example 4

**Input:**

```javascript
input = "file.txt"
```

**Output:**

```text
8
```

**Explanation:**

The file is directly present at the root level.

```text
file.txt
```

Its absolute path is simply its file name.

Therefore, the absolute path length is `8`.

---

## Example 5

**Input:**

```javascript
input = "dir\n\tsubdir1\n\t\tsubdir2\n\t\t\tsubdir3"
```

**Output:**

```text
0
```

**Explanation:**

The input represents the following file system:

```text
dir
└── subdir1
    └── subdir2
        └── subdir3
```

Although the file system contains multiple nested directories, it does not contain any files.

Therefore, the output is `0`.

---

## Example 6

**Input:**

```javascript
input = "a.txt\nlongfile.txt"
```

**Output:**

```text
12
```

**Explanation:**

The file system contains two files at the root level.

```text
Root
├── a.txt
└── longfile.txt
```

Their absolute path lengths are:

| Absolute Path | Length |
|---|---:|
| a.txt | 5 |
| longfile.txt | 12 |

The longest absolute file path has a length of `12`.

---

## Constraints

- `1 <= input.length <= 10^4`
- The input string may contain:
  - Lowercase English letters.
  - Uppercase English letters.
  - Digits.
  - Spaces (` `).
  - Newline characters (`\n`).
  - Tab characters (`\t`).
  - Dot characters (`.`).
- All file and directory names have positive length.
- The input is guaranteed to represent a valid file system.

---

## Expected Input and Output

| Property | Description |
|---|---|
| Input | A string representing the file system |
| Output | An integer |
| Newline character | Separates file and directory entries |
| Tab character | Determines the nesting depth |
| Dot character | Separates a file name and its extension |
| Path separator | Forward slash (`/`) |
| Required result | Length of the longest absolute file path |
| No files present | Return `0` |

---

## Important Notes

- Return the length of the longest absolute file path, not the path itself.
- Only paths ending at a file are considered valid candidates.
- A directory path must not be considered, even if it is longer than every file path.
- Include forward slash separators when calculating the path length.
- Include the file extension and the dot character in the path length.
- Do not include newline or indentation tab characters in the path length.
- Files may exist directly at the root level.
- The file system may contain multiple root-level files or directories.
- The longest absolute path is determined by its total character count, not its nesting depth.
- Return `0` if the file system contains only directories.

## Solution

[Walkthrough](./doc/Approch1.md) · [JavaScript implementation](./code/index.js)
