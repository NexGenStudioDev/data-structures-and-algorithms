# 🚀 Data Structures and Algorithms (DSA) Handbook

<p align="center">
  <img src="https://img.shields.io/badge/Curriculum-36%20Chapters-brightgreen?style=for-the-badge&logo=gitbook&logoColor=white" alt="36 Chapters" />
  <img src="https://img.shields.io/badge/Primary%20Language-JavaScript-blue?style=for-the-badge&logo=javascript&logoColor=white" alt="Primary language: JavaScript" />
  <img src="https://img.shields.io/badge/Platforms-LeetCode%20%7C%20GFG%20%7C%20Codeforces-orange?style=for-the-badge&logo=leetcode&logoColor=white" alt="Platforms" />
  <img src="https://img.shields.io/badge/Learning%20Path-Beginner%20to%20Advanced-success?style=for-the-badge" alt="Learning path: beginner to advanced" />
</p>

> A JavaScript-first learning path through data structures, algorithms, mathematical foundations, and problem-solving practice.

---

## 🧭 Choose Your Starting Level

For a complete study schedule, exam checklist, and interview answer framework, see the [Zero to Monster roadmap](./Learning-Paths/Zero-to-Monster.md). Use the [Zero to Master curriculum](./Learning-Paths/Curriculum.md) to find individual topics, prerequisites, and planned lessons.

Follow the chapter numbers in order if you are new to DSA. If you already know the foundations, use these stages to find a suitable entry point. Each stage builds on earlier concepts; the labels describe the intended starting level, not a strict limit on who can study a chapter.

| Stage | Chapters | Focus | You are ready to move on when you can… |
|---|---|---|---|
| **Beginner** | [Beginner guide](./Learning-Paths/Beginner.md) · Chapters 01–05 | DSA vocabulary, programming practice, algorithms, and complexity | Explain a simple algorithm and estimate how its work grows with input size. |
| **Intermediate** | [Intermediate guide](./Learning-Paths/Intermediate.md) · Chapters 06–16, 18 | Arrays, strings, searching, sorting, pointers, linked lists, stacks, queues, hashing, sets, recursion, and binary trees | Choose a fitting structure or pattern and trace its state on a small example. |
| **Advanced** | [Advanced guide](./Learning-Paths/Advanced.md) · Chapters 17, 19–28, 30 | Backtracking, BSTs, heaps, tries, graphs, DSU, greedy methods, dynamic programming, bit manipulation, advanced structures, and number theory | State the key invariant or correctness reason, analyze trade-offs, and handle constraints. |
| **Interview practice** | [29](#-phase-8-interview-mastery--gameplan) | Patterns, problem tracking, revision, and study planning | Explain your approach, alternatives, correctness, and complexity clearly. |

These stages are a navigation aid across the existing numbered chapters. Problem-solving practice can be used alongside any stage; chapter numbers and existing chapter folders remain the canonical structure.

## ⚡ Quick Jump Navigation

- [Zero to Master curriculum, prerequisites, and priorities](./Learning-Paths/Curriculum.md)
- [Repository organization audit](./Learning-Paths/Repository-Audit.md)
- [🗺️ Master Curriculum Roadmap](#️-master-curriculum-roadmap)
- [📚 Complete Table of Contents](#-complete-table-of-contents)
- [🧾 Abhishek’s Practice Tracker](./Abhishek%20tracker.md)
- [🧾 Akanksha’s Practice Tracker](./Akanksha%20tracker.md)
- [Phase 1: Foundations & Complexity Analysis (`Ch-01` to `Ch-05`)](#-phase-1-foundations--complexity-analysis)
- [Phase 2: Core Linear Data Structures (`Ch-06` to `Ch-10`)](#-phase-2-core-linear-data-structures--techniques)
- [Phase 3: Pointer Structures, Stacks & Queues (`Ch-11` to `Ch-13`)](#-phase-3-pointer-structures-stacks--queues)
- [Phase 4: Hashing & Sets (`Ch-14` to `Ch-15`)](#-phase-4-hashing--sets)
- [Phase 5: Recursion, Backtracking & Search Trees (`Ch-16` to `Ch-19`)](#-phase-5-recursion-backtracking--search-trees)
- [Phase 6: Heaps, Tries & Graph Mastery (`Ch-20` to `Ch-24`)](#-phase-6-heaps-tries--graph-mastery)
- [Phase 7: Optimization Paradigms & Advanced Structures (`Ch-25` to `Ch-28`)](#-phase-7-optimization-paradigms--advanced-data-structures)
- [Phase 8: Interview Mastery & Gameplan (`Ch-29`)](#-phase-8-interview-mastery--gameplan)
- [Phase 9: Mathematical Foundations & Number Theory (`Ch-30`)](#-phase-9-mathematical-foundations--number-theory)
- [Advanced extensions (Ch-31 to Ch-36)](#advanced-extensions)
- [⚡ Master Time & Space Complexity Cheatsheet](#-master-time--space-complexity-cheatsheet)
- [🎯 The 14 Must-Know Algorithmic Patterns](#-the-14-must-know-algorithmic-patterns)
- [⏱️ Input Constraints vs Target Complexity Target](#️-input-constraints-vs-target-complexity-target)
- [📁 Repository Structure & Multi-Platform Convention](#-repository-structure--multi-platform-convention)
- [🛠️ How to Contribute & Add Future Code](#️-how-to-contribute--add-future-code)
- [🏆 Recommended 90-Day Study Schedule](#-recommended-90-day-study-schedule)

Each tracker lists 308 practice questions. Abhishek’s tracker links 58 entries to both a local question and solution. Personal completion is tracked independently.

---

## 🗺️ Master Curriculum Roadmap

```text
Phase 1: Foundations & Complexity Analysis       (Ch-01 ➔ Ch-05)
  │
Phase 2: Fundamental Linear Data Structures       (Ch-06 ➔ Ch-10)
  │
Phase 3: Pointer Structures, Stacks & Queues      (Ch-11 ➔ Ch-13)
  │
Phase 4: Hashing, Fast Lookups & Sets             (Ch-14 ➔ Ch-15)
  │
Phase 5: Recursion, Backtracking & Search Trees   (Ch-16 ➔ Ch-19)
  │
Phase 6: Heaps, Tries & Graph Mastery             (Ch-20 ➔ Ch-24)
  │
Phase 7: Optimization & Advanced Paradigms        (Ch-25 ➔ Ch-28)
  │
Phase 8: Interview Patterns & 90-Day Gameplan     (Ch-29)
  │
Phase 9: Mathematical Foundations & Number Theory (Ch-30)
```

---

## 📚 Complete Table of Contents

Priorities go from P0 (essential) through P3 (expert). Chapter rows summarize the intended scope. The [curriculum index](./Learning-Paths/Curriculum.md) links directly to existing material and labels planned coverage. For general interview prep, work through P0 and P1, then use [Chapter 29](./Ch-29-DSA-Patterns-and-Interview-Roadmap/README.md) and the 90-day schedule below for revision.

### 🟢 Phase 1: Foundations & Complexity Analysis

| Chapter | Topic | Description & Core Concepts | Primary Level | Priority |
|:---:|---|---|:---:|:---:|
| [Ch-01](./Ch-01-Introduction-to-DSA/README.md) | **Introduction to DSA** | What is data, types of data, data structure definition, linear vs non-linear structures, memory models | Beginner | P0 |
| [Ch-02](./Ch-02-What-is-an-Algorithm/README.md) | **What is an Algorithm** | Definition, characteristics, flowcharts, pseudocode, algorithm building blocks | Beginner | P0 |
| [Ch-03](./Ch-03-Basic-Programming-Questions/README.md) | **Basic Programming Questions** | Loops, conditionals, functions, math fundamentals, building algorithmic logic | Beginner | P0 |
| [Ch-04](./Ch-04-Time-Complexity-Fast-vs-Slow/README.md) | **Time Complexity: Fast vs Slow** | Why wall-clock time fails, growth rates, hardware independence, operations counting | Beginner | P0 |
| [Ch-05](./Ch-05-Time-and-Space-Complexity/README.md) | **Time & Space Complexity & Constraints** | Asymptotic bounds, time/space growth, and constraint-aware estimates | Beginner | P0 |

---

### 🟡 Phase 2: Core Linear Data Structures & Techniques

| Chapter | Topic | Description & Core Concepts | Primary Level | Priority |
|:---:|---|---|:---:|:---:|
| [Ch-06](./Ch-06-Arrays/README.md) | **Arrays & 2D Matrices** | Indexed access, prefix sums, difference arrays, 2D matrix traversal, LeetCode | Beginner–Inter | P0 |
| [Ch-07](./Ch-07-Strings/README.md) | **Strings & Advanced Matching** | Immutability, character frequencies, palindromes, KMP, Rabin-Karp, Z-Algorithm, Manacher's | Beginner–Inter | P0 |
| [Ch-08](./Ch-08-Searching-Algorithms/README.md) | **Searching Algorithms** | Linear search, binary search master guide, lower/upper bounds, rotated arrays, binary search on answer space (Sqrt(x)) | Intermediate | P0 |
| [Ch-09](./Ch-09-Sorting-Algorithms/README.md) | **Sorting Algorithms** | Bubble, Selection, Insertion, Merge Sort, Quick Sort, Cyclic Sort, Counting/Radix Sort | Intermediate | P0 |
| [Ch-10](./Ch-10-Two-Pointers-and-Sliding-Window/README.md) | **Two Pointers & Sliding Window** | Converging pointers, fixed/variable window, fast & slow pointers, interval sweep-line | Intermediate | P0 |

---

### 🟠 Phase 3: Pointer Structures, Stacks & Queues

| Chapter | Topic | Description & Core Concepts | Primary Level | Priority |
|:---:|---|---|:---:|:---:|
| [Ch-11](./Ch-11-Linked-Lists/README.md) | **Linked Lists** | Singly, Doubly, Circular Linked Lists, pointer manipulation, fast/slow cycle detection | Intermediate | P0 |
| [Ch-12](./Ch-12-Stacks/README.md) | **Stacks** | LIFO principle, array & linked-list implementations, monotonic stack, arithmetic expressions (12 solutions) | Intermediate | P0 |
| [Ch-13](./Ch-13-Queues/README.md) | **Queues** | FIFO principle, circular ring buffer, Deque (double-ended queue), monotonic queue | Intermediate | P0 |

---

### 🟣 Phase 4: Hashing & Sets

| Chapter | Topic | Description & Core Concepts | Primary Level | Priority |
|:---:|---|---|:---:|:---:|
| [Ch-14](./Ch-14-Hash-Maps-and-Hash-Tables/README.md) | **Hash Maps & Hash Tables** | Hash functions, collision resolution (chaining vs open addressing), load factor, frequency maps | Intermediate | P0 |
| [Ch-15](./Ch-15-Sets/README.md) | **Sets** | Unordered set vs ordered set, mathematical set operations, fast deduplication | Intermediate | P0 |

---

### 🔵 Phase 5: Recursion, Backtracking & Search Trees

| Chapter | Topic | Description & Core Concepts | Primary Level | Priority |
|:---:|---|---|:---:|:---:|
| [Ch-16](./Ch-16-Recursion/README.md) | **Recursion** | Call stack, base cases, recurrence relations, tree & linear recursion (Factorial, 1-to-N, N-to-1, Power) | Intermediate | P0 |
| [Ch-17](./Ch-17-Backtracking/README.md) | **Backtracking** | State-space trees, pruning, subsets, permutations, combinations, N-Queens, Sudoku | Inter–Advanced | P1 |
| [Ch-18](./Ch-18-Trees/README.md) | **Binary Trees** | Hierarchical structures, Preorder, Inorder, Postorder, BFS Level-Order, tree height & diameter | Intermediate | P0 |
| [Ch-19](./Ch-19-Binary-Search-Trees/README.md) | **Binary Search Trees (BST)** | BST invariant, search, insert, delete (3 cases), LCA, validation, self-balancing tree intro | Inter–Advanced | P1 |

---

### 🔴 Phase 6: Heaps, Tries & Graph Mastery

| Chapter | Topic | Description & Core Concepts | Primary Level | Priority |
|:---:|---|---|:---:|:---:|
| [Ch-20](./Ch-20-Heaps-and-Priority-Queues/README.md) | **Heaps & Priority Queues** | Min-Heap, Max-Heap, array representation, $O(N)$ heapify, Top-K elements pattern | Inter–Advanced | P1 |
| [Ch-21](./Ch-21-Tries/README.md) | **Tries (Prefix Trees)** | Trie node structure, insert, search, prefix matching, autocomplete, bitwise XOR Trie | Inter–Advanced | P2 |
| [Ch-22](./Ch-22-Graphs-Basics-and-Traversal/README.md) | **Graphs (Basics & Traversal)** | Adjacency matrix vs list, BFS, DFS, cycle detection (directed & undirected), bipartite check | Inter–Advanced | P1 |
| [Ch-23](./Ch-23-Advanced-Graph-Algorithms/README.md) | **Advanced Graph Algorithms** | Topological Sort (Kahn's), Dijkstra, Bellman-Ford, Floyd-Warshall, Prim's/Kruskal's MST, Tarjan's | Advanced | P2 |
| [Ch-24](./Ch-24-Disjoint-Set-Union-DSU/README.md) | **Disjoint Set Union (DSU)** | Union-Find, path compression, union by rank/size, cycle detection, dynamic connectivity | Advanced | P1 |

---

### 🟤 Phase 7: Optimization Paradigms & Advanced Data Structures

| Chapter | Topic | Description & Core Concepts | Primary Level | Priority |
|:---:|---|---|:---:|:---:|
| [Ch-25](./Ch-25-Greedy-Algorithms/README.md) | **Greedy Algorithms** | Greedy choice property, optimal substructure, interval scheduling, fractional knapsack | Inter–Advanced | P1 |
| [Ch-26](./Ch-26-Dynamic-Programming/README.md) | **Dynamic Programming (DP)** | Memoization vs Tabulation, 1D DP, 2D Grid DP, Knapsack, LCS, LIS, Tree DP, Bitmask DP, Digit DP | Advanced | P1 |
| [Ch-27](./Ch-27-Bit-Manipulation/README.md) | **Bit Manipulation** | Bitwise operators, two's complement, Brian Kernighan trick, bitmasking subsets, bitwise DP | Inter–Advanced | P1 |
| [Ch-28](./Ch-28-Advanced-Data-Structures/README.md) | **Advanced Data Structures** | Segment Trees, Fenwick Trees (BIT), Sparse Table RMQ, Skip Lists, Bloom Filters | Expert | P2 |

---

### 🏆 Phase 8: Interview Mastery & Gameplan

| Chapter | Topic | Description & Core Concepts | Primary Level | Priority |
|:---:|---|---|:---:|:---:|
| [Ch-29](./Ch-29-DSA-Patterns-and-Interview-Roadmap/README.md) | **DSA Patterns & Interview Roadmap** | The 14 Must-Know LeetCode Patterns, Blind 75 / NeetCode 150 Checklist, 90-Day prep plan | All Levels | P0 |

---

### 🔢 Phase 9: Mathematical Foundations & Number Theory

| Chapter | Topic | Description & Core Concepts | Primary Level | Priority |
|:---:|---|---|:---:|:---:|
| [Ch-30](./Ch-30-Math-and-Number-Theory-for-DSA/README.md) | **Math & Number Theory for DSA** | Euclidean GCD/LCM, Sieve of Eratosthenes, Fast Modular Exponentiation, Fermat's Inverse, Catalan Numbers, Nim Game Theory | Inter–Advanced | P2 |

---

### Advanced extensions

These chapters extend the existing learning sequence. Each curriculum phase lists its prerequisites and indicates which lessons are available.

| Chapter | Topic | Core concepts | Level | Priority | Material |
|:---:|---|---|---|:---:|---|
| [Ch-31](./Ch-31-Divide-and-Conquer) | Divide and Conquer | Inversion counting, selection, Karatsuba, Strassen, closest pair | Advanced | P1–P3 | [See existing sorting and searching cross-links](./Learning-Paths/Curriculum.md#phase-13--divide-and-conquer) |
| [Ch-32](./Ch-32-Interval-Algorithms-and-Sweep-Line) | Interval Algorithms & Sweep Line | Interval operations, scheduling, active events, and coverage | Intermediate–Advanced | P1–P2 | [Planned topics and related practice](./Learning-Paths/Curriculum.md#phase-15--interval-algorithms-and-sweep-line) |
| [Ch-33](./Ch-33-Advanced-Problem-Solving-Techniques) | Advanced Problem-Solving Techniques | Meet in the middle, offline queries, Mo’s algorithm, and small-to-large merging | Advanced | P2–P3 | [See cross-links for existing techniques](./Learning-Paths/Curriculum.md#phase-27--advanced-problem-solving-techniques) |
| [Ch-34](./Ch-34-Randomized-and-Probabilistic-Algorithms) | Randomized & Probabilistic Algorithms | Randomized selection, reservoir sampling, shuffling, and probabilistic structures | Advanced–Expert | P3 | [See related sorting and probabilistic structures](./Learning-Paths/Curriculum.md#phase-28--randomized-and-probabilistic-algorithms) |
| [Ch-35](./Ch-35-Computational-Geometry) | Computational Geometry | Orientation, segment intersection, convex hull, and rotating calipers | Advanced–Expert | P3 | [Planned](./Learning-Paths/Curriculum.md#phase-29--computational-geometry) |
| [Ch-36](./Ch-36-Game-Theory-and-Computational-Complexity/README.md) | Game Theory & Computational Complexity | Game states, minimax, complexity classes, reductions, and approximation | Advanced–Expert | P3 | [Stone Game walkthrough available](./Learning-Paths/Curriculum.md#phase-30--game-theory-and-computational-complexity) |

---

## ⚡ Master Time & Space Complexity Cheatsheet

### Typical Operation Costs

These are common DSA models, not promises about every language implementation. `n` is the number of stored items, `h` is a tree's height, `L` is a key's length, and `deg(v)` is a graph vertex's number of neighbors.

| Structure | Useful operation costs | Important assumption |
|---|---|---|
| **Array** | Index access $O(1)$; search $O(n)$; middle insert/delete $O(n)$; end add/remove usually amortized $O(1)$ | Dynamic-array model; JavaScript does not guarantee a physical memory layout. |
| **Stack** | Push, pop, top $O(1)$ | Operations are limited to the top. |
| **Queue** | Enqueue, dequeue, front $O(1)$ | Use a ring buffer or a queue implementation that avoids shifting all items. |
| **Linked list** | Search/access by position $O(n)$; insert/delete at head or a known node $O(1)$ | For a singly linked list, deletion by known node generally also needs its predecessor. |
| **Hash map / set** | Lookup, add, delete average $O(1)$; worst case can be $O(n)$ | Average costs depend on hashing, key size, and implementation. |
| **Unbalanced BST** | Search, insert, delete $O(h)$; worst case $O(n)$ | A tree can become a chain. |
| **Balanced BST** | Search, insert, delete $O(\log n)$ | Balancing keeps height logarithmic. |
| **Binary heap** | Peek extreme $O(1)$; insert/remove extreme $O(\log n)$; search arbitrary item $O(n)$ | Heap order does not fully sort the elements. |
| **Trie** | Search/insert $O(L)$ | Child lookup cost and memory depend on the alphabet and node representation. |
| **Graph adjacency list** | List neighbors $O(\deg(v))$; full BFS/DFS $O(V+E)$ | The graph is stored with one neighbor list per vertex. |
---

### Sorting Algorithms

| Algorithm | Best Time | Average Time | Worst Time | Auxiliary Space | Stability | In-Place? |
|---|:---:|:---:|:---:|:---:|:---:|:---:|
| **Bubble Sort** | $O(N)$ | $O(N^2)$ | $O(N^2)$ | $O(1)$ | Stable | Yes |
| **Selection Sort** | $O(N^2)$ | $O(N^2)$ | $O(N^2)$ | $O(1)$ | Unstable | Yes |
| **Insertion Sort** | $O(N)$ | $O(N^2)$ | $O(N^2)$ | $O(1)$ | Stable | Yes |
| **Merge Sort** | $O(N \\log N)$ | $O(N \\log N)$ | $O(N \\log N)$ | $O(N)$ | Stable | No |
| **Quick Sort** | $O(N \\log N)$ | $O(N \\log N)$ | $O(N^2)$ | $O(\\log N)$ | Unstable | Yes |
| **Heap Sort** | $O(N \\log N)$ | $O(N \\log N)$ | $O(N \\log N)$ | $O(1)$ | Unstable | Yes |
| **Counting Sort** | $O(N + K)$ | $O(N + K)$ | $O(N + K)$ | $O(K)$ | Stable | No |
| **Radix Sort** | $O(D \\cdot (N + B))$ | $O(D \\cdot (N + B))$ | $O(D \\cdot (N + B))$ | $O(N + B)$ | Stable | No |
| **Cyclic Sort** | $O(N)$ | $O(N)$ | $O(N)$ | $O(1)$ | Unstable | Yes |

---

## 🎯 The 14 Must-Know Algorithmic Patterns

| Pattern | When to Use It | Classic Practice Problems |
|---|---|---|
| **1. Sliding Window** | Subarray or substring problems with target sum, max/min, or uniqueness constraints | LeetCode #3, #76, #209, #424 |
| **2. Two Pointers** | Sorted arrays, pair sums, palindrome verification, partition problems | LeetCode #11, #15, #125, #167 |
| **3. Fast & Slow Pointers** | Cycle detection in linked lists/arrays, finding middle nodes, happy numbers | LeetCode #141, #142, #202, #287 |
| **4. Merge Intervals** | Overlapping time ranges, meeting rooms, interval insertions | LeetCode #56, #57, #252, #435 |
| **5. Cyclic Sort** | Arrays containing numbers in a defined range (e.g. $1$ to $N$ or $0$ to $N$) | LeetCode #41, #268, #287, #448 |
| **6. In-place Linked List Reversal** | Reversing nodes in sublists or groups without allocating new nodes | LeetCode #24, #25, #92, #206 |
| **7. Tree BFS** | Level-order traversals, shortest path in unweighted trees, level maximums | LeetCode #102, #103, #199, #637 |
| **8. Tree DFS** | Path sums, subtree calculations, diameter, lowest common ancestor | LeetCode #112, #124, #236, #543 |
| **9. Two Heaps** | Dynamically maintaining the median or balance between two halves | LeetCode #295, #480, #502 |
| **10. Subsets & Backtracking** | Exhaustive generation of combinations, permutations, or grid paths | LeetCode #39, #46, #51, #78, #79 |
| **11. Modified Binary Search** | Searching in rotated arrays, boundary discovery, search on answer space | LeetCode #33, #34, #153, #875 |
| **12. Top 'K' Elements** | Finding $K$ largest, smallest, or most frequent items efficiently | LeetCode #215, #347, #373, #973 |
| **13. K-way Merge** | Merging $K$ sorted lists, arrays, or matrices using a heap | LeetCode #23, #378, #632 |
| **14. 0/1 Knapsack & DP** | Optimization under capacity/weight constraints, overlapping subproblems | LeetCode #70, #198, #300, #322, #416 |

---

## ⏱️ Input Constraints vs Target Complexity Target

Runtime limits differ by platform, problem, and language. An estimate such as $10^8$ simple operations per second is only a rough rule of thumb, not a promise. Use input limits, test-case counts, memory limits, and operation costs to judge an approach.

| Input Size ($N$) | Target Time Complexity | Expected Algorithm / Paradigm |
|---|:---:|---|
| $N \\le 10$ to $12$ | $O(N!)$ or $O(N^2 \\cdot 2^N)$ | Permutations, Travelling Salesperson (TSP) DP |
| $N \\le 20$ to $25$ | $O(2^N)$ | Exhaustive Backtracking, Bitmask DP |
| $N \\le 100$ | $O(N^4)$ or $O(N^3)$ | 3-loop Brute Force, Floyd-Warshall All-Pairs Shortest Path |
| $N \\le 500$ to $1,000$ | $O(N^2)$ | Nested Loops, 2D Grid DP, Bubble/Insertion Sort |
| $N \\le 10^5$ to $10^6$ | $O(N \\log N)$ or $O(N)$ | Sorting, Binary Search, Sliding Window, Two Pointers, DSU, Segment Tree |
| $N \\ge 10^9$ | $O(\\log N)$ or $O(1)$ | Fast Exponentiation, Binary Search on Range, Math Formula, Bitwise Tricks |

---

## 📁 Repository Structure & Multi-Platform Convention

The repository supports multiple coding platforms (**LeetCode**, **GeeksforGeeks**, **TakeUForward**, **Codeforces**, **HackerRank**). Follow this clean, standardized directory convention:

```text
Ch-XX-Topic-Name/
├── 01-Topic-Subfolder/
│   ├── README.md               # Concepts, theory & algorithmic intuition
│   ├── code/                   # Reference code implementations (JS / Python)
│   └── .gitignore              # Pre-configured folder gitignore
├── LeetCode/
│   └── Problem-Name/
│       ├── Question.md         # Problem description & constraints
│       ├── Solution.md         # Detailed explanation, dry runs, diagrams
│       ├── code/
│       │   ├── solution.js     # JavaScript implementation
│       │   ├── solution.py     # Python implementation
│       │   └── solution.cpp    # C++ implementation
│       └── images/             # Visual dry runs and trace diagrams
├── geeksforgeeks/
│   └── Problem-Name/
│       ├── Question.md
│       ├── Solution.md
│       └── code/
├── README.md                   # Chapter overview, syllabus, problem roadmap
└── .gitignore                  # Chapter gitignore
```

---

The [curriculum](./Learning-Paths/Curriculum.md) identifies canonical topic locations. A folder containing only tracking files is reserved for future learning material.

## 🛠️ How to Contribute & Add Future Code

Use the [contribution guide](./CONTRIBUTING.md) to report an issue or submit a pull request. See the [repository guidelines](./Agent.md) and [code of conduct](./CODE_OF_CONDUCT.md).

## License

The handbook is available under the [MIT License](./LICENSE). Third-party material remains subject to its original terms.

---

## 🏆 Recommended 90-Day Study Schedule

- **Days 1–10:** Algorithmic Analysis, Time/Space Complexity, Arrays & Strings (`Ch-01` to `Ch-07`).
- **Days 11–20:** Searching, Sorting, Two Pointers & Sliding Window (`Ch-08` to `Ch-10`).
- **Days 21–30:** Linked Lists, Stacks, Queues & Hash Maps (`Ch-11` to `Ch-15`).
- **Days 31–45:** Recursion, Backtracking & Binary Trees (`Ch-16` to `Ch-19`).
- **Days 46–60:** Heaps, Tries & Graph Traversals (`Ch-20` to `Ch-24`).
- **Days 61–75:** Dynamic Programming & Greedy Algorithms (`Ch-25` to `Ch-28`).
- **Days 76–85:** Mathematical Algorithms & Number Theory (`Ch-30`).
- **Days 86–90:** LeetCode Patterns Revision, Mock Interviews & FAANG Checklist (`Ch-29`).

---

<p align="center">
  <b>Happy Coding! Keep practicing, stay consistent, and master DSA! 🚀</b>
</p>
