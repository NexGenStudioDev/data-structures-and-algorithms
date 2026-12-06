You want Chapter 2 written normally in the chat, with detailed explanations, C++ and JavaScript code, and diagrams directly alongside the concepts — not separate downloadable image files.

# **Chapter 2: Two-Dimensional Arrays (2D Arrays)**

## **2.1 What is a Two-Dimensional Array?**

A two-dimensional array is a data structure that organizes elements into rows and columns.

It can also be understood as a collection of one-dimensional arrays, where each inner array represents a row.

Unlike a one-dimensional array, which requires a single index to access an element, a two-dimensional array requires two indices.

### **Visual representation**

### **General representation**

```
array[rowIndex][columnIndex]
```

For example:

```
arr[1][2] = 70
```

Here, `1` represents the row index and `2` represents the column index.

## **2.2 Understanding Rows and Columns**

A row represents a horizontal collection of elements, whereas a column represents a vertical collection of elements.

**Row (Horizontal)**

Row 1 = [4, 5, 6]

**Column (Vertical)**

Column 1 = [2, 5, 8]

## **2.3 Why Do We Need 2D Arrays?**

A 1D array can store multiple values, but when data naturally contains rows and columns, a 2D array provides a more convenient representation.

For example, consider the marks of three students in three subjects.

Using a 2D array makes it easier to access individual student marks, calculate subject-wise totals and perform row-wise or column-wise operations.

## **2.4 Declaration and Initialization**

### **C++**

```
int arr[3][3] = {
    {1, 2, 3},
    {4, 5, 6},
    {7, 8, 9}
};
```

Using vectors:

```
vector<vector<int>> arr = {
    {1, 2, 3},
    {4, 5, 6},
    {7, 8, 9}
};
```

### **JavaScript**

```
let arr = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];
```

### **Internal structure**

This diagram represents the conceptual nested-array structure, particularly in JavaScript.

## **2.5 Accessing Elements in a 2D Array**

The first index selects the row, while the second index selects the element within that row.

**C++**

```
cout << arr[1][2]; // 6
```

**JavaScript**

```
console.log(arr[1][2]); // 6
```

Time complexity: **O(1)**

## **2.6 Updating an Element**

Updating means replacing an existing element with a new value.

```
arr[1][1] = 100;
```

**Before updating**

**After updating**

Time complexity: **O(1)**

## **2.7 Memory Representation of 2D Arrays**

Although we visualize a 2D array using rows and columns, native C++ multidimensional arrays are stored in contiguous linear memory.

### **Row-major order**

Elements are stored row by row.

Address calculation formula:

\\[ Address=B+(i\times C+j)\times S \\]

### **Column-major order**

Elements are stored column by column.

Address calculation formula:

\\[ Address=B+(j\times R+i)\times S \\]

JavaScript nested arrays and C++ nested vectors do not guarantee this contiguous layout for the entire matrix.

## **2.8 Traversal in 2D Arrays**

Traversal is the process of visiting elements of an array systematically.

### **A. Row-wise traversal**

**C++**

```
for (int i = 0; i < rows; i++) {
    for (int j = 0; j < cols; j++) {
        cout << arr[i][j] << " ";
    }
}
```

**JavaScript**

```
for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
        console.log(arr[i][j]);
    }
}
```

### **B. Column-wise traversal**

**C++**

```
for (int j = 0; j < cols; j++) {
    for (int i = 0; i < rows; i++) {
        cout << arr[i][j] << " ";
    }
}
```

**JavaScript**

```
for (let j = 0; j < cols; j++) {
    for (let i = 0; i < rows; i++) {
        console.log(arr[i][j]);
    }
}
```

### **Interactive dry run**

Row-wiseColumn-wise

Row (i)

# **0**

Column (j)

# **0**

Current value

# **1**

Output

[1]

PreviousNext step

Time complexity: **O(rows × columns)**

Auxiliary space complexity: **O(1)**

## **2.9 Insertion and Deletion**

### **Row insertion**

```
// C++ vector
arr.push_back({7, 8, 9});
```

```
// JavaScript
arr.push([7, 8, 9]);
```

### **Column insertion**

**C++**

```
vector<int> newCol = {10, 20, 30};

for (int i = 0; i < arr.size(); i++) {
    arr[i].push_back(newCol[i]);
}
```

**JavaScript**

```
let newCol = [10, 20, 30];

for (let i = 0; i < arr.length; i++) {
    arr[i].push(newCol[i]);
}
```

### **Row deletion**

```
// C++
arr.erase(arr.begin() + 1);
```

```
// JavaScript
arr.splice(1, 1);
```

### **Column deletion**

**C++**

```
for (int i = 0; i < arr.size(); i++) {
    arr[i].erase(arr[i].begin() + 1);
}
```

**JavaScript**

```
for (let i = 0; i < arr.length; i++) {
    arr[i].splice(1, 1);
}
```

These insertion and deletion operations require dynamic arrays or vectors and assume valid indices.

## **2.10 Basic Mathematical Operations**

### **Row sum and column sum**

### **Row sum**

**C++**

```
for (int i = 0; i < rows; i++) {
    int sum = 0;

    for (int j = 0; j < cols; j++) {
        sum += arr[i][j];
    }

    cout << sum << endl;
}
```

**JavaScript**

```
for (let i = 0; i < rows; i++) {
    let sum = 0;

    for (let j = 0; j < cols; j++) {
        sum += arr[i][j];
    }

    console.log(sum);
}
```

### **Column sum**

**C++**

```
for (int j = 0; j < cols; j++) {
    int sum = 0;

    for (int i = 0; i < rows; i++) {
        sum += arr[i][j];
    }

    cout << sum << endl;
}
```

**JavaScript**

```
for (let j = 0; j < cols; j++) {
    let sum = 0;

    for (let i = 0; i < rows; i++) {
        sum += arr[i][j];
    }

    console.log(sum);
}
```

## **2.11 Time and Space Complexity**

| Operation                   | Time complexity |
| --------------------------- | --------------- |
| Accessing an element        | O(1)            |
| Updating an element         | O(1)            |
| Traversing a row            | O(C)            |
| Traversing a column         | O(R)            |
| Complete traversal          | O(R × C)        |
| Linear searching            | O(R × C)        |
| Calculating all row sums    | O(R × C)        |
| Calculating all column sums | O(R × C)        |
| Total storage space         | O(R × C)        |

## **2.12 Chapter Summary**

**Next chapter: Matrix Traversal Patterns and Algorithms**

Advanced algorithms such as diagonal traversal, boundary traversal, wave traversal, spiral matrix, transpose and rotation will be covered separately.