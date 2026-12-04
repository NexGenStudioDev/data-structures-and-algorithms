# Chapter 1: Introduction to Multidimensional Arrays

> **Data Structures and Algorithms (DSA) — From Beginner to Interview Ready**
>
> Prerequisites: Basic understanding of arrays, variables, loops and indexing.
>
> Programming languages: C, C++ and JavaScript.

## Table of Contents

1. [Introduction](#1-introduction)
2. [What is a Dimension in an Array?](#2-what-is-a-dimension-in-an-array)
3. [What is a Multidimensional Array?](#3-what-is-a-multidimensional-array)
4. [Why Do We Need Multidimensional Arrays?](#4-why-do-we-need-multidimensional-arrays)
5. [Classification of Arrays](#5-classification-of-arrays)
6. [Basic Terminologies](#6-basic-terminologies)
7. [Indexing](#7-indexing)
8. [Memory Representation](#8-memory-representation)
9. [Rectangular and Jagged Arrays](#9-rectangular-and-jagged-arrays)
10. [Basic Operations](#10-basic-operations)
11. [Time and Space Complexity](#11-time-and-space-complexity)
12. [Real-World Applications](#12-real-world-applications)
13. [Importance in DSA](#13-importance-in-dsa)
14. [Comparison](#14-comparison)
15. [Advantages and Disadvantages](#15-advantages-and-disadvantages)
16. [Interview Questions](#16-interview-questions)
17. [Test Your Understanding](#17-test-your-understanding)
18. [Chapter Summary](#18-chapter-summary)
19. [Completion Checklist](#19-completion-checklist)

---

## 1. Introduction

In programming, we often need to store and manage large amounts of data. An array is one of the most fundamental data structures that allows us to store multiple elements using a single variable.

However, not every type of data can be naturally represented as a simple linear sequence. Consider a school's student marks table, a chessboard, an image containing thousands of pixels, or a spreadsheet containing rows and columns.

To represent such structured data conveniently, we use **multidimensional arrays**. Before understanding them, we must first understand what a dimension means in an array.

## 2. What is a Dimension in an Array?

A dimension represents an axis along which the elements of an array are organized. For a regular array, the number of dimensions determines the number of indices required to access an individual element.

| Array | Dimensions | Required indices |
|---|---:|---|
| 1D | 1 | `arr[i]` |
| 2D | 2 | `arr[i][j]` |
| 3D | 3 | `arr[i][j][k]` |
| 4D | 4 | `arr[i][j][k][l]` |
| N-dimensional | N | N indices |

**1D — Linear representation**

```text
Index     0    1    2    3    4
        +----+----+----+----+----+
        | 10 | 20 | 30 | 40 | 50 |
        +----+----+----+----+----+
```

![1D Array](./Images/1D-Array.png)

**2D — Rows and columns**

```text
           Col 0  Col 1  Col 2
          +------+------+------+
Row 0     |  10  |  20  |  30  |
          +------+------+------+
Row 1     |  40  |  50  |  60  |
          +------+------+------+
Row 2     |  70  |  80  |  90  |
          +------+------+------+
```

![2D Array](./Images/2D-Array.png)

**3D — Collection of 2D layers**

```text
     Layer 0        Layer 1
     +---+---+      +---+---+
     | 1 | 2 |      | 5 | 6 |
     +---+---+      +---+---+
     | 3 | 4 |      | 7 | 8 |
     +---+---+      +---+---+
```

![2D Array](./Images/3D-Array.png)

## 3. What is a Multidimensional Array?

**Definition:** A multidimensional array is an array that organizes elements in two or more dimensions, where each individual element is accessed using multiple indices.

In simple words, it can be understood as an **array of arrays**. Unlike a one-dimensional array, multidimensional arrays allow us to represent data using rows, columns, layers and other dimensions.

```javascript
// One-dimensional array
let numbers = [10, 20, 30, 40, 50];

// Multidimensional array
let matrix = [
    [10, 20, 30],
    [40, 50, 60],
    [70, 80, 90]
];
```

The outer array in the second example contains three inner arrays. Each inner array represents a row. Therefore, it is a two-dimensional array.

## 4. Why Do We Need Multidimensional Arrays?

A one-dimensional array is sufficient for a simple collection of values. However, real-world data often contains relationships involving more than one dimension.

Suppose we want to store the marks of three students in four subjects.

| Student | Mathematics | English | Science | Computer |
|---|---:|---:|---:|---:|
| Student 1 | 80 | 90 | 75 | 85 |
| Student 2 | 70 | 65 | 90 | 88 |
| Student 3 | 95 | 92 | 89 | 96 |

### Approach 1: Single-dimensional array

![Single-dimensional array](./Images/Using-a-Single-Dimensional-Array.png)

```javascript
let marks = [80, 90, 75, 85, 70, 65, 90, 88, 95, 92, 89, 96];
let studentIndex = 1;
let subjectIndex = 2;
let totalSubjects = 4;
let index = studentIndex * totalSubjects + subjectIndex;
console.log(marks[index]); // 90
```

The relationship between students and subjects is not immediately visible. Additional index calculations are needed, and row-wise and column-wise operations are less intuitive.

### Approach 2: Multidimensional array

![Single-dimensional array](./Images/Using-a-%20Multidimensional%20Array.png)

```javascript
let marks = [
    [80, 90, 75, 85],
    [70, 65, 90, 88],
    [95, 92, 89, 96]
];
console.log(marks[1][2]); // 90
```

```cpp
// Valid in C and C++
int marks[3][4] = {
    {80, 90, 75, 85},
    {70, 65, 90, 88},
    {95, 92, 89, 96}
};
// marks[1][2] is 90
```

```text
             Math  English  Science  Computer
Student 0     80      90       75       85
Student 1     70      65      [90]      88
Student 2     95      92       89       96
                              ^
                         marks[1][2]
```

Both representations can store the same values. Multidimensional arrays make the logical structure clearer, but do not automatically improve time complexity.

## 5. Classification of Arrays

![Classification of Array](./Images/Classification-of%20Arrays-Based-on%20Dimensions.png)

### 5.1 One-Dimensional Array (1D)

A one-dimensional array stores elements in a linear sequence. Each element is accessed using a single index.

**C / C++**

```cpp
int arr[5] = {10, 20, 30, 40, 50};
// arr[2] == 30
```

**JavaScript**

```javascript
let arr = [10, 20, 30, 40, 50];
console.log(arr[2]); // 30
```

Applications: marks, prices, salaries and sequences of numbers.

### 5.2 Two-Dimensional Array (2D)

A two-dimensional array organizes elements into rows and columns. It can be understood as a collection of one-dimensional arrays. A rectangular 2D array commonly represents a matrix, table or grid.

![Two-Dimensional Array](./Images/Two-Dimensional%20Array.png)

**C / C++**

```cpp
int arr[3][3] = {
    {1, 2, 3},
    {4, 5, 6},
    {7, 8, 9}
};
```

**JavaScript**

```javascript
let arr = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];
console.log(arr[1][2]); // 6
```

General representation: `arr[row][column]`. Here, index 1 represents the second row and index 2 represents the third column.

Applications: matrices, spreadsheets, chessboards, Sudoku and grid-based algorithms. Detailed operations are reserved for Chapter 2.

### 5.3 Three-Dimensional Array (3D)

![Three-Dimensional Array](./Images/Three-Dimensional%20Array.png)

A three-dimensional array organizes elements into multiple layers, each containing rows and columns. It can be understood as a collection of two-dimensional arrays.

```text
      Layer 0           Layer 1
      1  2  3           7  8  9
      4  5  6          10 11 12
```

**C / C++**

```cpp
int arr[2][2][3] = {
    {{1, 2, 3}, {4, 5, 6}},
    {{7, 8, 9}, {10, 11, 12}}
};
// arr[1][0][2] == 9
```

**JavaScript**

```javascript
let arr = [
    [[1, 2, 3], [4, 5, 6]],
    [[7, 8, 9], [10, 11, 12]]
];
console.log(arr[1][0][2]); // 9
```

General representation: `arr[layer][row][column]`.

Applications: RGB images, volumetric data, scientific simulations and dynamic programming with three state variables.

### 5.4 N-Dimensional Array

An N-dimensional array contains N dimensions. Higher-dimensional arrays are particularly useful in machine learning, deep learning and scientific computing.

```text
1D: arr[i]
2D: arr[i][j]
3D: arr[i][j][k]
4D: arr[i][j][k][l]
```

For general placement preparation, prioritize 2D arrays and matrix algorithms.

## 6. Basic Terminologies

| Term | Meaning |
|---|---|
| Dimension | An axis of an array |
| Index | Position along a dimension |
| Row | Horizontal collection of elements |
| Column | Vertical collection of elements |
| Layer | A 2D slice of a 3D array |
| Shape | Size along each dimension |
| Element | An individual stored value |
| Cell | An individual matrix position |
| Traversal | Visiting elements systematically |
| Base address | Starting memory address |
| Offset | Distance from the starting position |

### Shape and total elements

```cpp
int arr[3][4];
```

```text
Dimensions = 2
Rows       = 3
Columns    = 4
Shape      = 3 × 4
Elements   = 12
```

For a rectangular array: **Total elements = d1 × d2 × ... × dn**.

| Declaration | Shape | Total elements |
|---|---|---:|
| `arr[5]` | 5 | 5 |
| `arr[2][3]` | 2 × 3 | 6 |
| `arr[3][4]` | 3 × 4 | 12 |
| `arr[2][3][4]` | 2 × 3 × 4 | 24 |
| `arr[2][2][3][4]` | 2 × 2 × 3 × 4 | 48 |

## 7. Indexing

C, C++ and JavaScript use zero-based indexing. For a dimension of size `n`, valid indices range from `0` to `n - 1`.

```javascript
let arr = [
    [10, 20, 30],
    [40, 50, 60],
    [70, 80, 90]
];
console.log(arr[1]);    // [40, 50, 60]
console.log(arr[1][2]); // 60
```

Dry run:

```text
Step 1: arr[1] selects the second row.
        [40, 50, 60]
Step 2: index 2 selects the third element.
        [40, 50, 60]
                  ^
Result: 60
```

C/C++ out-of-bounds native array access causes undefined behavior. In JavaScript, a missing array element usually returns `undefined`; attempting to index an undefined row throws a TypeError.

## 8. Memory Representation

The logical representation of an array differs from its physical memory representation. Computer memory is linearly addressed.


### 8.1 Row-major order

Native multidimensional arrays in C and C++ store elements contiguously, row by row.

```cpp
int arr[2][3] = {{10, 20, 30}, {40, 50, 60}};
```



![Three-Dimensional Array](./Images/Row-Major-Order.png)


Element offset: `i * cols + j`.

### 8.2 Column-major order

All elements of the first column are stored before the second column, and so on. Commonly used in Fortran and MATLAB.

```text
Logical structure:     Physical sequence:
10  20  30             10 → 40 → 20 → 50 → 30 → 60
40  50  60
```

![Three-Dimensional Array](./Images/Column-major-order.png)


Element offset: `j * rows + i`.

| Feature | Row-major | Column-major |
|---|---|---|
| Order | Row by row | Column by column |
| Common languages | C, C++ | Fortran, MATLAB |
| Offset | `i * cols + j` | `j * rows + i` |

Detailed memory address calculations are reserved for Chapter 2.

### 8.3 JavaScript memory representation

JavaScript represents multidimensional arrays using nested array objects. The outer array contains references to inner arrays.

```javascript
let arr = [[10, 20, 30], [40, 50, 60], [70, 80, 90]];
```

```text
Outer array
├── arr[0] ──> [10, 20, 30]
├── arr[1] ──> [40, 50, 60]
└── arr[2] ──> [70, 80, 90]
```

JavaScript does not guarantee contiguous physical memory for nested arrays. Similarly, C++ `vector<vector<int>>` stores each inner vector contiguously, but the entire matrix need not be contiguous.

## 9. Rectangular and Jagged Arrays

A rectangular array has equal row lengths. A jagged (ragged) array can have different row lengths.

```javascript
let rectangular = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
let jagged = [[1, 2, 3], [4, 5], [6, 7, 8, 9]];
```

```text
Rectangular       Jagged
1  2  3           1  2  3
4  5  6           4  5
7  8  9           6  7  8  9
```

| Feature | Rectangular | Jagged |
|---|---|---|
| Row lengths | Equal | May differ |
| Total elements | Rows × columns | Sum of row lengths |
| Native C/C++ array | Supported | Not directly supported |
| C++ nested vectors | Supported | Supported |
| JavaScript | Supported | Supported |

C can represent jagged structures using arrays of pointers. Most matrix-based DSA problems use rectangular arrays.

## 10. Basic Operations

| Operation | Description |
|---|---|
| Declaration | Defining the array |
| Initialization | Assigning initial values |
| Accessing | Retrieving an element |
| Updating | Modifying an element |
| Traversal | Visiting elements |
| Searching | Finding a value |
| Insertion | Adding elements or rows in dynamic representations |
| Deletion | Removing elements or rows in dynamic representations |
| Transformation | Changing element arrangement |

Native C/C++ arrays have fixed sizes. Detailed operations and algorithms will be covered in Chapter 2.

## 11. Time and Space Complexity

For a rectangular 2D array with `m` rows and `n` columns:

| Operation | Complexity |
|---|---|
| Access | O(1) |
| Update | O(1) |
| Traverse a row | O(n) |
| Traverse a column | O(m) |
| Traverse all elements | O(m × n) |
| Unsorted search (worst case) | O(m × n) |
| Storage space | O(m × n) |

A 3 × 4 array has four elements per row and three rows, so traversal visits 12 elements. For a square matrix, O(m × n) becomes O(n²). Not every 2D traversal is necessarily O(n²).

These estimates assume ordinary constant-time indexing and a fixed number of dimensions.

## 12. Real-World Applications

| Application | Representation |
|---|---|
| Game development | Chessboards, Sudoku, Tic-Tac-Toe |
| Image processing | Height × width for grayscale; additional color channels for RGB |
| Spreadsheets | Rows and columns of records |
| Pathfinding | Grid of obstacles and accessible cells |
| AI and machine learning | Datasets, weights, embeddings and tensors |
| Scientific computing | Simulations and numerical data |

## 13. Importance in DSA

Multidimensional arrays provide the foundation for important algorithmic patterns.

| Pattern | Application |
|---|---|
| Matrix traversal | Visit elements in different orders |
| Two pointers | Reverse and rotate matrices |
| Boundary pointers | Spiral traversal |
| Binary search | Search appropriately sorted matrices |
| Prefix sum | Rectangular region sums |
| Hashing | Track rows, columns and values |
| DFS | Connected regions |
| BFS | Shortest unweighted grid paths |
| Backtracking | Sudoku and Word Search |
| Dynamic programming | Unique Paths and Minimum Path Sum |
| Graph algorithms | Adjacency matrices and grid graphs |

### Important LeetCode problems

| Problem | Difficulty | Pattern |
|---|---|---|
| [1672. Richest Customer Wealth](https://leetcode.com/problems/richest-customer-wealth/) | Easy | Row traversal |
| [1572. Matrix Diagonal Sum](https://leetcode.com/problems/matrix-diagonal-sum/) | Easy | Diagonal traversal |
| [867. Transpose Matrix](https://leetcode.com/problems/transpose-matrix/) | Easy | Transformation |
| [566. Reshape the Matrix](https://leetcode.com/problems/reshape-the-matrix/) | Easy | Index mapping |
| [54. Spiral Matrix](https://leetcode.com/problems/spiral-matrix/) | Medium | Boundary pointers |
| [48. Rotate Image](https://leetcode.com/problems/rotate-image/) | Medium | Two pointers |
| [73. Set Matrix Zeroes](https://leetcode.com/problems/set-matrix-zeroes/) | Medium | In-place marking |
| [74. Search a 2D Matrix](https://leetcode.com/problems/search-a-2d-matrix/) | Medium | Binary search |
| [240. Search a 2D Matrix II](https://leetcode.com/problems/search-a-2d-matrix-ii/) | Medium | Staircase search |
| [200. Number of Islands](https://leetcode.com/problems/number-of-islands/) | Medium | DFS/BFS |
| [994. Rotting Oranges](https://leetcode.com/problems/rotting-oranges/) | Medium | Multi-source BFS |
| [62. Unique Paths](https://leetcode.com/problems/unique-paths/) | Medium | Dynamic programming |

Beginners are not expected to solve all these problems immediately.

## 14. Comparison

| Feature | Single-dimensional | Multidimensional |
|---|---|---|
| Dimensions | One | Two or more |
| Structure | Linear | Structured or nested |
| Indexing | Single index | Multiple indices |
| Traversal | Usually one loop | Usually nested loops |
| Element access | O(1) | O(1) for fixed dimensions |
| Native C/C++ storage | Contiguous | Contiguous |
| Example | List of marks | Student marks table |

## 15. Advantages and Disadvantages

### Advantages

- Natural representation of structured data.
- Direct indexed access.
- Intuitive row-wise and column-wise operations.
- Useful for mathematical and scientific computations.
- Foundation for advanced DSA patterns.

### Disadvantages

- Multiple indices require careful management.
- Traversing many elements can be computationally expensive.
- Memory requirements may grow rapidly with additional dimensions.
- Native C/C++ arrays cannot be resized directly.
- Incorrect boundaries may cause errors or undefined behavior.
- Dense arrays may waste memory when most cells are unused.

## 16. Interview Questions

**Q1. What is a multidimensional array?**

An array with two or more dimensions, where an individual element is accessed using multiple indices.

**Q2. Why do we need multidimensional arrays?**

They represent structured data such as matrices, tables, images and grids naturally.

**Q3. Is a 2D array an array of arrays?**

Yes. Native C/C++ 2D arrays contain arrays as elements. JavaScript uses nested array objects.

**Q4. What is the difference between a 2D array and a matrix?**

A 2D array is a programming representation. A matrix is a rectangular mathematical arrangement of elements. A jagged array is not a rectangular matrix.

**Q5. Are multidimensional arrays stored contiguously?**

Native C/C++ multidimensional arrays are contiguous. JavaScript nested arrays and C++ nested vectors do not guarantee contiguous storage across all rows.

**Q6. What is row-major order?**

Elements are stored row by row.

**Q7. What is column-major order?**

Elements are stored column by column.

**Q8. What is a jagged array?**

An array of arrays whose inner arrays may have different lengths.

**Q9. What is the complexity of accessing a 2D array element?**

O(1) under the standard indexed-access model.

**Q10. What is the complexity of traversing a 2D array?**

O(m × n), where m is the number of rows and n is the number of columns.

**Q11. Can a multidimensional array be represented using a 1D array?**

Yes. A rectangular 2D array can be flattened using row-major mapping: `index = row * cols + col`.

**Q12. Are 3D arrays important for placements?**

They are useful in certain DP and specialized problems, but beginners should prioritize 2D arrays and matrix algorithms.

## 17. Test Your Understanding

1. How many elements are in `arr[3][4]`?
2. How many indices are required for a 3D array element?
3. Which storage order is used by native C/C++ arrays?
4. What is the traversal complexity of an m × n array?
5. Which array can contain rows of different lengths?
6. For `[[1,2,3],[4,5,6]]`, what is `arr[1][2]`?
7. Does JavaScript guarantee contiguous memory for nested arrays?
8. What is the last valid column index of `arr[3][5]`?

<details>
<summary>Show answers</summary>

1. 12 (3 × 4).
2. Three.
3. Row-major order.
4. O(m × n).
5. Jagged array.
6. 6.
7. No.
8. 4.

</details>

## 18. Chapter Summary

| Concept | Key takeaway |
|---|---|
| Multidimensional array | Two or more dimensions |
| Dimension | An axis of the array |
| 2D array | Rows and columns |
| 3D array | Layers, rows and columns |
| Indexing | Starts from zero |
| Total elements | Product of dimension sizes for rectangular arrays |
| Row-major | Row-by-row storage |
| Column-major | Column-by-column storage |
| JavaScript | Nested arrays |
| Jagged array | Rows may differ in length |
| Access | O(1) for fixed dimensions |
| 2D traversal | O(m × n) |

## 19. Completion Checklist

- [ ] Understand dimensions and multidimensional arrays.
- [ ] Understand why multidimensional arrays are needed.
- [ ] Differentiate 1D, 2D and 3D arrays.
- [ ] Understand indexing and shape.
- [ ] Calculate total elements.
- [ ] Understand memory representation.
- [ ] Differentiate row-major and column-major order.
- [ ] Differentiate rectangular and jagged arrays.
- [ ] Understand basic time and space complexity.
- [ ] Understand real-world and DSA applications.
- [ ] Complete interview questions and assessment.

---

## Next Chapter — Two-Dimensional Arrays and Matrix Algorithms

Chapter 2 will cover detailed declaration, initialization, input/output, memory address calculation, traversal, basic operations, transpose, rotation, spiral matrix, searching algorithms and interview-oriented problem-solving.

**Chapter 1 intentionally focuses on foundational concepts.**
