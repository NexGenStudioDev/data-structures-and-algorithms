# Zero to Master curriculum

Use the [handbook](../README.md) for the numbered chapters and the [study roadmap](./Zero-to-Monster.md) for daily practice and revision. The phases below follow prerequisites across chapters.

**Available** links to existing notes, an implementation, or a worked example. **Planned** links to a reserved topic directory. A row with both labels has some material and specific gaps to fill.

| Priority | Use |
|---|---|
| P0 · Essential | Start here for general software engineering interviews |
| P1 · Important | Add for medium and hard interview problems |
| P2 · Advanced | Use for challenging interviews and competitive programming |
| P3 · Expert | Study when your goals require specialized techniques |

## Phase index

| Phase | Suggested prerequisites |
|---|---|
| [Phase 01 · Foundations and Complexity Analysis](#phase-01--foundations-and-complexity-analysis) | Basic programming familiarity |
| [Phase 02 · Arrays and Matrices](#phase-02--arrays-and-matrices) | [01](#phase-01--foundations-and-complexity-analysis) |
| [Phase 03 · Strings](#phase-03--strings) | [01](#phase-01--foundations-and-complexity-analysis) |
| [Phase 04 · Searching Algorithms](#phase-04--searching-algorithms) | [02](#phase-02--arrays-and-matrices) |
| [Phase 05 · Sorting Algorithms](#phase-05--sorting-algorithms) | [02](#phase-02--arrays-and-matrices) |
| [Phase 06 · Two Pointers](#phase-06--two-pointers) | [02](#phase-02--arrays-and-matrices), [05](#phase-05--sorting-algorithms) |
| [Phase 07 · Sliding Window](#phase-07--sliding-window) | [06](#phase-06--two-pointers), [08](#phase-08--hashing-and-sets) |
| [Phase 08 · Hashing and Sets](#phase-08--hashing-and-sets) | [02](#phase-02--arrays-and-matrices) |
| [Phase 09 · Linked Lists](#phase-09--linked-lists) | [02](#phase-02--arrays-and-matrices), [06](#phase-06--two-pointers) |
| [Phase 10 · Stacks, Queues and Deques](#phase-10--stacks-queues-and-deques) | [02](#phase-02--arrays-and-matrices), [09](#phase-09--linked-lists) |
| [Phase 11 · Recursion](#phase-11--recursion) | [01](#phase-01--foundations-and-complexity-analysis) |
| [Phase 12 · Backtracking and Exhaustive Search](#phase-12--backtracking-and-exhaustive-search) | [11](#phase-11--recursion) |
| [Phase 13 · Divide and Conquer](#phase-13--divide-and-conquer) | [04](#phase-04--searching-algorithms), [05](#phase-05--sorting-algorithms), [11](#phase-11--recursion) |
| [Phase 14 · Greedy Algorithms](#phase-14--greedy-algorithms) | [02](#phase-02--arrays-and-matrices), [05](#phase-05--sorting-algorithms), [08](#phase-08--hashing-and-sets) |
| [Phase 15 · Interval Algorithms and Sweep Line](#phase-15--interval-algorithms-and-sweep-line) | [05](#phase-05--sorting-algorithms), [14](#phase-14--greedy-algorithms) |
| [Phase 16 · Trees](#phase-16--trees) | [09](#phase-09--linked-lists), [10](#phase-10--stacks-queues-and-deques), [11](#phase-11--recursion) |
| [Phase 17 · Binary Search Trees and Balanced Trees](#phase-17--binary-search-trees-and-balanced-trees) | [16](#phase-16--trees) |
| [Phase 18 · Heaps and Priority Queues](#phase-18--heaps-and-priority-queues) | [10](#phase-10--stacks-queues-and-deques), [16](#phase-16--trees) |
| [Phase 19 · Tries and Advanced String Algorithms](#phase-19--tries-and-advanced-string-algorithms) | [03](#phase-03--strings), [08](#phase-08--hashing-and-sets) |
| [Phase 20 · Graph Fundamentals](#phase-20--graph-fundamentals) | [10](#phase-10--stacks-queues-and-deques), [11](#phase-11--recursion) |
| [Phase 21 · Advanced Graph Algorithms](#phase-21--advanced-graph-algorithms) | [18](#phase-18--heaps-and-priority-queues), [20](#phase-20--graph-fundamentals) |
| [Phase 22 · Disjoint Set Union](#phase-22--disjoint-set-union) | [20](#phase-20--graph-fundamentals) |
| [Phase 23 · Dynamic Programming](#phase-23--dynamic-programming) | [11](#phase-11--recursion), [12](#phase-12--backtracking-and-exhaustive-search) |
| [Phase 24 · Bit Manipulation](#phase-24--bit-manipulation) | [01](#phase-01--foundations-and-complexity-analysis), [02](#phase-02--arrays-and-matrices) |
| [Phase 25 · Mathematics and Number Theory](#phase-25--mathematics-and-number-theory) | [01](#phase-01--foundations-and-complexity-analysis) |
| [Phase 26 · Advanced Data Structures](#phase-26--advanced-data-structures) | [08](#phase-08--hashing-and-sets), [16](#phase-16--trees) |
| [Phase 27 · Advanced Problem-Solving Techniques](#phase-27--advanced-problem-solving-techniques) | [07](#phase-07--sliding-window), [23](#phase-23--dynamic-programming), [26](#phase-26--advanced-data-structures) |
| [Phase 28 · Randomized and Probabilistic Algorithms](#phase-28--randomized-and-probabilistic-algorithms) | [05](#phase-05--sorting-algorithms), [08](#phase-08--hashing-and-sets), [25](#phase-25--mathematics-and-number-theory) |
| [Phase 29 · Computational Geometry](#phase-29--computational-geometry) | [05](#phase-05--sorting-algorithms), [13](#phase-13--divide-and-conquer), [25](#phase-25--mathematics-and-number-theory) |
| [Phase 30 · Game Theory and Computational Complexity](#phase-30--game-theory-and-computational-complexity) | [11](#phase-11--recursion), [23](#phase-23--dynamic-programming), [25](#phase-25--mathematics-and-number-theory) |
| [Phase 31 · Interview and Competitive Programming Mastery](#phase-31--interview-and-competitive-programming-mastery) | [02](#phase-02--arrays-and-matrices), [04](#phase-04--searching-algorithms), [07](#phase-07--sliding-window), [08](#phase-08--hashing-and-sets), [16](#phase-16--trees), [20](#phase-20--graph-fundamentals), [23](#phase-23--dynamic-programming) |

## Phase 01 · Foundations and Complexity Analysis

| Topic | Concepts and variations | Priority | Material |
|---|---|:---:|---|
| Introduction to DSA | Data, data structures, algorithms, linear and non-linear structures | P0 | [Available](../Ch-01-Introduction-to-DSA/README.md) |
| Algorithm Fundamentals | Pseudocode, flowcharts, correctness, termination, invariants | P0 | [Available](../Ch-02-What-is-an-Algorithm/README.md) · [Planned · Correctness Termination and Invariants](../Ch-05-Time-and-Space-Complexity/01-Correctness-Termination-and-Invariants) |
| Programming Fundamentals | Variables, loops, conditions, functions, mathematical logic | P0 | [Available](../Ch-03-Basic-Programming-Questions/README.md) |
| Memory Fundamentals | Stack, heap, pointers, references, memory allocation | P0 | [Available](../Ch-16-Recursion/02-Functions-Call-Stack-and-Recursion) · [Planned · Heap Pointers and Memory Allocation](../Ch-05-Time-and-Space-Complexity/02-Heap-Pointers-and-Memory-Allocation) |
| Time Complexity | Operation counting, growth rates, best, average and worst cases | P0 | [Available](../Ch-05-Time-and-Space-Complexity/Time-Complexity/02_Mastering-Time-Complexity.md) |
| Space Complexity | Auxiliary space, input space, recursion stack | P0 | [Available](../Ch-05-Time-and-Space-Complexity/README.md) · [Planned · Input Auxiliary and Recursion Space](../Ch-05-Time-and-Space-Complexity/03-Input-Auxiliary-and-Recursion-Space) |
| Asymptotic Analysis | Big O, Big Omega, Big Theta, little-o, little-omega | P0 | [Available](../Ch-05-Time-and-Space-Complexity/Time-Complexity) · [Planned · Little o and Little Omega](../Ch-05-Time-and-Space-Complexity/04-Little-o-and-Little-Omega) |
| Advanced Complexity | Amortized analysis, recurrence relations, Master Theorem, recursion trees | P0 | [Available](../Ch-16-Recursion/03-How-to-Think-About-Recursive-Problems) · [Planned · Amortized Analysis](../Ch-05-Time-and-Space-Complexity/05-Amortized-Analysis) · [Planned · Master Theorem and Recursion Trees](../Ch-05-Time-and-Space-Complexity/06-Master-Theorem-and-Recursion-Trees) |
| Constraint Analysis | Selecting algorithms based on input constraints | P0 | [Available](../Ch-05-Time-and-Space-Complexity/Constraints-in-DSA/README.md) |

## Phase 02 · Arrays and Matrices

| Topic | Concepts and variations | Priority | Material |
|---|---|:---:|---|
| Arrays | Static arrays, dynamic arrays, indexing, traversal | P0 | [Available](../Ch-06-Arrays/01-Array-Fundamentals/README.md) |
| Array Operations | Insertion, deletion, searching, updating, rotation, reversal | P0 | [Available](../Ch-06-Arrays/01-Array-Fundamentals/README.md) · [Planned · Array Rotation and Reversal](../Ch-06-Arrays/04-Array-Rotation-and-Reversal) |
| Subarrays | Contiguous subarrays, enumeration, maximum subarray | P0 | [Available](../Ch-10-Two-Pointers-and-Sliding-Window/02_Sliding_Window/Readme.md#31-subarray) · [Planned · Subarray Enumeration](../Ch-06-Arrays/06-Subarray-Enumeration) |
| Subsequences | Generation, counting, optimization | P0 | [Available](../Ch-10-Two-Pointers-and-Sliding-Window/02_Sliding_Window/Readme.md#33-subsequence) · [Planned · Subsequence Counting and Optimization](../Ch-06-Arrays/07-Subsequence-Counting-and-Optimization) |
| Multidimensional Arrays | 2D, 3D and multidimensional arrays | P1 | [Available](../Ch-06-Arrays/05-Multidimensional%20Arrays/01-Introduction-to-Multidimensional-Arrays/Readme.md) |
| Matrix Algorithms | Transpose, rotation, spiral traversal, diagonal traversal | P1 | [Available](../Ch-06-Arrays/05-Multidimensional%20Arrays/README.md) · [Planned · Diagonal Traversal](../Ch-06-Arrays/08-Diagonal-Traversal) |
| Matrix Operations | Matrix multiplication, searching, row and column operations | P0 | [Available](../Ch-06-Arrays/05-Multidimensional%20Arrays/2D/README.md) · [Planned · Matrix Multiplication](../Ch-06-Arrays/09-Matrix-Multiplication) |
| Kadane's Algorithm | Maximum, minimum and circular subarray | P0 | [Available](../Ch-03-Basic-Programming-Questions/README.md#-question-74-kadanes-algorithm-maximum-subarray-sum) · [Planned · Minimum and Circular Kadane](../Ch-06-Arrays/10-Minimum-and-Circular-Kadane) |
| Prefix Sum | 1D and 2D prefix sums, range queries | P0 | [Available](../Ch-06-Arrays/02-Prefix-Sum-and-Difference-Array/README.md) |
| Suffix Techniques | Suffix sum, suffix maximum, suffix minimum | P0 | [Planned · Suffix Techniques](../Ch-06-Arrays/11-Suffix-Techniques) |
| Prefix and Suffix Products | Product except self | P0 | [Planned · Prefix and Suffix Products](../Ch-06-Arrays/12-Prefix-and-Suffix-Products) |
| Difference Arrays | 1D and 2D difference arrays, range updates | P0 | [Available](../Ch-06-Arrays/02-Prefix-Sum-and-Difference-Array/README.md) · [Planned · 2D Difference Arrays](../Ch-06-Arrays/13-2D-Difference-Arrays) |
| Prefix XOR | XOR range queries | P0 | [Planned · Prefix XOR](../Ch-06-Arrays/14-Prefix-XOR) |

## Phase 03 · Strings

| Topic | Concepts and variations | Priority | Material |
|---|---|:---:|---|
| String Fundamentals | Character indexing, traversal, mutability and immutability | P0 | [Available](../Ch-07-Strings/01-String-Fundamentals/README.md) |
| String Operations | Reverse, concatenate, compare, split, substring | P0 | [Available](../Ch-07-Strings/01-String-Fundamentals/README.md) |
| Character Frequency | Frequency arrays, maps | P0 | [Available](../Ch-07-Strings/01-String-Fundamentals/README.md) |
| Palindromes | Checking, expansion, longest palindrome | P0 | [Available](../Ch-07-Strings/03-Palindromic-Algorithms-Manacher/README.md) |
| Anagrams | Frequency-based and sorting-based approaches | P0 | [Available](../Ch-07-Strings/01-String-Fundamentals/README.md) |
| Substrings | Generation, searching, optimization | P0 | [Available](../Ch-10-Two-Pointers-and-Sliding-Window/02_Sliding_Window/Readme.md#32-substring) · [Planned · Substring Generation](../Ch-07-Strings/04-Substring-Generation) |
| Subsequences | Checking and generation | P0 | [Available](../Ch-10-Two-Pointers-and-Sliding-Window/02_Sliding_Window/Readme.md#33-subsequence) |
| String Encoding | Encoding, decoding, compression | P0 | [Planned · String Encoding](../Ch-07-Strings/05-String-Encoding) |
| String Hashing | Rolling hash, polynomial hashing | P0 | [Available](../Ch-07-Strings/02-Advanced-String-Matching-KMP-Rabin-Karp-Z/README.md) · [Planned · Polynomial Hashing](../Ch-07-Strings/06-Polynomial-Hashing) |
| Pattern Matching | Basic and advanced string matching | P0 | [Available](../Ch-07-Strings/02-Advanced-String-Matching-KMP-Rabin-Karp-Z/README.md) |

## Phase 04 · Searching Algorithms

| Topic | Concepts and variations | Priority | Material |
|---|---|:---:|---|
| Sequential Searching | Linear Search, Sentinel Linear Search | P0 | [Available](../Ch-08-Searching-Algorithms/01-Linear-Search/README.md) · [Planned · Sentinel Linear Search](../Ch-08-Searching-Algorithms/06-Sentinel-Linear-Search) |
| Binary Search | Iterative and Recursive Binary Search | P0 | [Available](../Ch-08-Searching-Algorithms/02-Binary-Search/README.md) · [Planned · Recursive Binary Search](../Ch-08-Searching-Algorithms/07-Recursive-Binary-Search) |
| Binary Search Boundaries | Lower Bound, Upper Bound | P0 | [Available](../Ch-08-Searching-Algorithms/02-Binary-Search/README.md) |
| Occurrence Searching | First Occurrence, Last Occurrence, Count Occurrences | P0 | [Available](../Ch-08-Searching-Algorithms/02-Binary-Search/README.md) · [Planned · First Last and Count Occurrences](../Ch-08-Searching-Algorithms/08-First-Last-and-Count-Occurrences) |
| Modified Binary Search | Floor, Ceil, Search Insert Position | P0 | [Available](../Ch-08-Searching-Algorithms/02-Binary-Search/README.md) · [Planned · Floor Ceil and Search Insert](../Ch-08-Searching-Algorithms/09-Floor-Ceil-and-Search-Insert) |
| Rotated Arrays | Searching, minimum element, rotation count | P0 | [Available](../Ch-08-Searching-Algorithms/02-Binary-Search/README.md) · [Planned · Rotated Minimum and Rotation Count](../Ch-08-Searching-Algorithms/10-Rotated-Minimum-and-Rotation-Count) |
| Peak Searching | Peak Element, mountain array | P0 | [Planned · Peak Element](../Ch-08-Searching-Algorithms/11-Peak-Element) · [Planned · Mountain Array](../Ch-08-Searching-Algorithms/12-Mountain-Array) |
| Matrix Searching | Flattened Binary Search, Staircase Search, row-wise search | P0 | [Available](../Ch-08-Searching-Algorithms/04-2D-Matrix-Search/README.md) · [Planned · Row Wise Matrix Search](../Ch-08-Searching-Algorithms/13-Row-Wise-Matrix-Search) |
| Binary Search on Answer | Minimum feasible answer, maximum feasible answer | P1 | [Available](../Ch-08-Searching-Algorithms/03-Binary-Search-on-Answer/README.md) |
| Monotonic Search | Monotonic predicates, search space reduction | P1 | [Available](../Ch-08-Searching-Algorithms/03-Binary-Search-on-Answer/README.md) |
| Advanced Searching | Jump Search, Interpolation Search, Exponential Search | P0 | [Planned · Jump Search](../Ch-08-Searching-Algorithms/14-Jump-Search) · [Planned · Interpolation Search](../Ch-08-Searching-Algorithms/15-Interpolation-Search) · [Planned · Exponential Search](../Ch-08-Searching-Algorithms/16-Exponential-Search) |
| Additional Searching | Fibonacci Search, Ternary Search | P0 | [Planned · Fibonacci Search](../Ch-08-Searching-Algorithms/17-Fibonacci-Search) · [Planned · Ternary Search](../Ch-08-Searching-Algorithms/18-Ternary-Search) |
| Continuous Search | Binary Search on real-valued answer spaces | P0 | [Planned · Continuous Binary Search](../Ch-08-Searching-Algorithms/19-Continuous-Binary-Search) |

## Phase 05 · Sorting Algorithms

| Topic | Concepts and variations | Priority | Material |
|---|---|:---:|---|
| Elementary Sorting | Bubble Sort, Selection Sort, Insertion Sort | P0 | [Available 1](../Ch-09-Sorting-Algorithms/01-Bubble-Sort/README.md) · [Available 2](../Ch-09-Sorting-Algorithms/02-Selection-Sort/README.md) · [Available 3](../Ch-09-Sorting-Algorithms/03-Insertion-Sort/README.md) |
| Divide and Conquer | Merge Sort, Quick Sort | P0 | [Available 1](../Ch-09-Sorting-Algorithms/04-Merge-Sort/README.md) · [Available 2](../Ch-09-Sorting-Algorithms/05-Quick-Sort/README.md) |
| Heap-Based Sorting | Heap Sort | P0 | [Available](../Ch-20-Heaps-and-Priority-Queues/01-Heap-Representation-and-Heapify/README.md) · [Planned · Heap Sort](../Ch-09-Sorting-Algorithms/09-Heap-Sort) |
| Non-Comparison Sorting | Counting Sort, Radix Sort, Bucket Sort | P0 | [Available](../Ch-09-Sorting-Algorithms/07-Non-Comparison-Sorts/README.md) · [Planned · Bucket Sort](../Ch-09-Sorting-Algorithms/10-Bucket-Sort) |
| Specialized Sorting | Shell Sort, Cycle Sort | P3 | [Planned · Shell Sort](../Ch-09-Sorting-Algorithms/11-Shell-Sort) · [Planned · Cycle Sort](../Ch-09-Sorting-Algorithms/12-Cycle-Sort) |
| Hybrid Sorting | Tim Sort, Intro Sort | P3 | [Planned · TimSort](../Ch-09-Sorting-Algorithms/13-TimSort) · [Planned · IntroSort](../Ch-09-Sorting-Algorithms/14-IntroSort) |
| Partition Algorithms | Lomuto Partition, Hoare Partition, Three-Way Partition | P0 | [Available](../Ch-09-Sorting-Algorithms/05-Quick-Sort/README.md) · [Planned · Hoare and Three Way Partition](../Ch-09-Sorting-Algorithms/15-Hoare-and-Three-Way-Partition) |
| Three-Category Sorting | Dutch National Flag Algorithm | P0 | [Available](../Ch-06-Arrays/README.md#3-essential-array-techniques) · [Planned · Dutch National Flag](../Ch-09-Sorting-Algorithms/16-Dutch-National-Flag) |
| Index Placement | Cyclic Sort patterns | P0 | [Available](../Ch-09-Sorting-Algorithms/06-Cyclic-Sort/README.md) |
| Selection Algorithms | Quickselect, Median of Medians | P3 | [Planned · Quickselect](../Ch-09-Sorting-Algorithms/17-Quickselect) · [Planned · Median of Medians](../Ch-09-Sorting-Algorithms/18-Median-of-Medians) |
| Advanced Sorting | External Merge Sort, Partial Sorting | P3 | [Planned · External Merge Sort](../Ch-09-Sorting-Algorithms/19-External-Merge-Sort) · [Planned · Partial Sorting](../Ch-09-Sorting-Algorithms/20-Partial-Sorting) |
| Comparator Techniques | Custom comparators, multi-key sorting | P0 | [Planned · Custom and Multi Key Comparators](../Ch-09-Sorting-Algorithms/21-Custom-and-Multi-Key-Comparators) |
| Sorting Theory | Stability, adaptiveness, in-place sorting, comparison lower bounds | P0 | [Available](../Ch-09-Sorting-Algorithms/README.md#-comprehensive-comparison-table) · [Planned · Comparison Sort Lower Bound](../Ch-09-Sorting-Algorithms/22-Comparison-Sort-Lower-Bound) |

## Phase 06 · Two Pointers

| Topic | Concepts and variations | Priority | Material |
|---|---|:---:|---|
| Opposite Direction | Converging pointers, pair sum, palindrome | P0 | [Available](../Ch-10-Two-Pointers-and-Sliding-Window/01_Two%20Pointers/01-Opposite-Direction/README.md) |
| Same Direction | Read-write pointers, removing duplicates, move zeroes | P0 | [Available](../Ch-10-Two-Pointers-and-Sliding-Window/01_Two%20Pointers/02-Same-Direction/README.md) |
| Fast and Slow | Cycle detection, middle element | P0 | [Available](../Ch-10-Two-Pointers-and-Sliding-Window/01_Two%20Pointers/03-Fast-and-Slow/README.md) |
| Fixed Gap | Maintaining distance between pointers | P0 | [Available](../Ch-10-Two-Pointers-and-Sliding-Window/01_Two%20Pointers/04-Fixed-Gap/README.md) |
| Two Input Pointers | Merging and comparing two sequences | P0 | [Available](../Ch-10-Two-Pointers-and-Sliding-Window/01_Two%20Pointers/05-Two-Input-Pointers/README.md) |
| Partition Pointers | Partitioning arrays | P0 | [Available](../Ch-10-Two-Pointers-and-Sliding-Window/01_Two%20Pointers/06-Partition-Pointers/README.md) |
| Three Pointers | Dutch National Flag, 3Sum | P1 | [Available](../Ch-10-Two-Pointers-and-Sliding-Window/01_Two%20Pointers/07-Three-Pointers/README.md) · [Planned · Three Pointers and 3Sum](../Ch-10-Two-Pointers-and-Sliding-Window/01_Two%20Pointers/07-Three-Pointers/01-Three-Pointers-and-3Sum) |
| Multiple Pointers | 4Sum, generalized K-Sum | P1 | [Planned · Multiple Pointers](../Ch-10-Two-Pointers-and-Sliding-Window/01_Two%20Pointers/08-Multiple-Pointers) |

## Phase 07 · Sliding Window

| Topic | Concepts and variations | Priority | Material |
|---|---|:---:|---|
| Fixed Size Window | Sum, average, maximum, minimum | P0 | [Available](../Ch-10-Two-Pointers-and-Sliding-Window/02_Sliding_Window/01-Fixed-Size-Window/README.md) |
| Variable Size Window | Expand and shrink techniques | P0 | [Available](../Ch-10-Two-Pointers-and-Sliding-Window/02_Sliding_Window/02-Variable-Size-Window/README.md) |
| Frequency-Based Window | Character and element frequencies | P0 | [Available](../Ch-10-Two-Pointers-and-Sliding-Window/02_Sliding_Window/03-Frequency-Based-Window/README.md) |
| Longest Valid Window | Longest substring, longest subarray | P0 | [Available](../Ch-10-Two-Pointers-and-Sliding-Window/02_Sliding_Window/04-Longest-Valid-Window/README.md) |
| Shortest Valid Window | Minimum covering window | P0 | [Available](../Ch-10-Two-Pointers-and-Sliding-Window/02_Sliding_Window/05-Shortest-Valid-Window/README.md) |
| At Most K | Counting valid subarrays and substrings | P1 | [Available](../Ch-10-Two-Pointers-and-Sliding-Window/02_Sliding_Window/06-At-Most-K/README.md) |
| Exactly K | At Most K transformation | P1 | [Available](../Ch-10-Two-Pointers-and-Sliding-Window/02_Sliding_Window/07-Exactly-K/README.md) |
| Monotonic Window | Sliding window maximum and minimum | P0 | [Available](../Ch-10-Two-Pointers-and-Sliding-Window/02_Sliding_Window/08-Monotonic-Window/README.md) |
| Advanced Windows | Multiple constraints, window optimization | P0 | [Available](../Ch-10-Two-Pointers-and-Sliding-Window/02_Sliding_Window/09-Advanced-Windows/README.md) · [Planned · Multiple Window Constraints](../Ch-10-Two-Pointers-and-Sliding-Window/02_Sliding_Window/09-Advanced-Windows/01-Multiple-Window-Constraints) |

## Phase 08 · Hashing and Sets

| Topic | Concepts and variations | Priority | Material |
|---|---|:---:|---|
| Hashing | Hash functions, hash values, collisions | P0 | [Available](../Ch-14-Hash-Maps-and-Hash-Tables/01-Hash-Table-Theory-and-Hash-Functions/README.md) |
| Hash Tables | Buckets, load factor, rehashing | P0 | [Available](../Ch-14-Hash-Maps-and-Hash-Tables/01-Hash-Table-Theory-and-Hash-Functions/README.md) |
| Collision Resolution | Separate chaining, open addressing | P0 | [Available](../Ch-14-Hash-Maps-and-Hash-Tables/02-Collision-Resolution-Chaining-and-Open-Addressing/README.md) |
| Probing | Linear probing, quadratic probing, double hashing | P0 | [Available](../Ch-14-Hash-Maps-and-Hash-Tables/02-Collision-Resolution-Chaining-and-Open-Addressing/README.md) · [Planned · Quadratic Probing and Double Hashing](../Ch-14-Hash-Maps-and-Hash-Tables/05-Quadratic-Probing-and-Double-Hashing) |
| Hash Maps | Frequency maps, complements, lookups | P0 | [Available](../Ch-14-Hash-Maps-and-Hash-Tables/03-Frequency-Counting-and-Lookup-Patterns/README.md) |
| Hash Sets | Membership checking, deduplication | P0 | [Available](../Ch-15-Sets/01-Set-Theory-and-Implementations/README.md) |
| Ordered Sets | Sorted sets and ordered operations | P0 | [Available](../Ch-15-Sets/01-Set-Theory-and-Implementations/README.md) |
| Multisets | Duplicate-aware ordered collections | P0 | [Planned · Multisets](../Ch-14-Hash-Maps-and-Hash-Tables/06-Multisets) |
| Set Operations | Union, intersection, difference | P0 | [Available](../Ch-15-Sets/02-Common-Set-Operations/README.md) |
| Advanced Hashing | Rolling hash, custom hashing | P0 | [Available](../Ch-07-Strings/02-Advanced-String-Matching-KMP-Rabin-Karp-Z/README.md) · [Planned · Custom Hashing](../Ch-14-Hash-Maps-and-Hash-Tables/07-Custom-Hashing) |
| Prefix Sum with Hashing | Subarray sum, frequency-based counting | P0 | [Planned · Prefix Sum with Hashing](../Ch-14-Hash-Maps-and-Hash-Tables/08-Prefix-Sum-with-Hashing) |

## Phase 09 · Linked Lists

| Topic | Concepts and variations | Priority | Material |
|---|---|:---:|---|
| Singly Linked List | Implementation and operations | P0 | [Available](../Ch-11-Linked-Lists/02-Singly-Linked-List/README.md) |
| Doubly Linked List | Implementation and operations | P0 | [Available](../Ch-11-Linked-Lists/03-Doubly-Linked-List/01-Doubly-Linked-List-Intro/readme.md) |
| Circular Singly Linked List | Implementation and operations | P0 | [Available](../Ch-11-Linked-Lists/04-Circular-Linked-List/README.md) |
| Circular Doubly Linked List | Implementation and operations | P0 | [Planned · Circular Doubly Linked List](../Ch-11-Linked-Lists/05-Circular-Doubly-Linked-List) |
| Linked List Reversal | Iterative, recursive, partial reversal | P0 | [Available](../Ch-11-Linked-Lists/02-Singly-Linked-List/README.md) · [Planned · Recursive and Partial Reversal](../Ch-11-Linked-Lists/06-Recursive-and-Partial-Reversal) |
| Cycle Detection | Floyd's cycle detection | P0 | [Available](../Ch-11-Linked-Lists/02-Singly-Linked-List/LeetCode/Linked%20List%20Cycle/solution.md) |
| Cycle Entry | Finding the starting node of a cycle | P0 | [Planned · Cycle Entry](../Ch-11-Linked-Lists/07-Cycle-Entry) |
| Linked List Merging | Sorted lists, K-way merge | P0 | [Available](../Ch-11-Linked-Lists/02-Singly-Linked-List/LeetCode/Merge%20k%20Sorted%20Lists/Solution/Approch1.md) |
| Linked List Intersection | Shared node detection | P0 | [Planned · Linked List Intersection](../Ch-11-Linked-Lists/08-Linked-List-Intersection) |
| Pointer Techniques | Dummy nodes, fast and slow pointers | P0 | [Available](../Ch-10-Two-Pointers-and-Sliding-Window/01_Two%20Pointers/Readme.md#33-fast-and-slow-pointers) · [Planned · Dummy Nodes](../Ch-11-Linked-Lists/09-Dummy-Nodes) |
| Advanced Problems | Palindrome, partition, reorder, random pointer | P1 | [Available](../Ch-11-Linked-Lists/02-Singly-Linked-List/LeetCode/Reorder%20List/doc/Approc1.md) · [Planned · Palindrome Partition and Random Pointer](../Ch-11-Linked-Lists/10-Palindrome-Partition-and-Random-Pointer) |

## Phase 10 · Stacks, Queues and Deques

| Topic | Concepts and variations | Priority | Material |
|---|---|:---:|---|
| Stack | LIFO, array and linked-list implementations | P0 | [Available](../Ch-12-Stacks/04-Complete-Stack-Implementation/docs/readme.md) · [Planned · Linked List Stack](../Ch-12-Stacks/08-Linked-List-Stack) |
| Expression Algorithms | Infix, prefix, postfix, expression evaluation | P0 | [Available](../Ch-12-Stacks/07-Arithmetic-Expressions/arithmetic-expressions-stack.md) |
| Monotonic Stack | Increasing and decreasing stacks | P0 | [Available](../Ch-12-Stacks/06-LeetCode-Questions/Daily%20Temperatures/docs/Approch1.Solution.md) · [Planned · Increasing and Decreasing Monotonic Stacks](../Ch-12-Stacks/09-Increasing-and-Decreasing-Monotonic-Stacks) |
| Next and Previous Elements | Greater and smaller element patterns | P0 | [Available](../Ch-12-Stacks/06-LeetCode-Questions/next-greater-element-i/docs/Solution.md) · [Planned · Previous Greater and Nearest Smaller](../Ch-12-Stacks/10-Previous-Greater-and-Nearest-Smaller) |
| Stack Contributions | Subarray minimums and maximums | P1 | [Planned · Subarray Minimums and Maximums](../Ch-12-Stacks/11-Subarray-Minimums-and-Maximums) |
| Histogram Algorithms | Largest rectangle, maximal rectangle | P1 | [Planned · Largest Rectangle in Histogram](../Ch-12-Stacks/12-Largest-Rectangle-in-Histogram) · [Planned · Maximal Rectangle](../Ch-12-Stacks/13-Maximal-Rectangle) |
| Queue | FIFO, array and linked-list implementations | P0 | [Available](../Ch-13-Queues/01-Standard-Queue/Ch-4-Complete-Queue-Implementation-in-JavaScript/readme.md) · [Planned · Linked List Queue](../Ch-12-Stacks/14-Linked-List-Queue) |
| Circular Queue | Ring buffer | P0 | [Available](../Ch-13-Queues/02-Circular-Queue/leetCode-question/Design%20Circular%20Queue/Solution/Approch1.md) |
| Deque | Double-ended queue | P0 | [Available](../Ch-13-Queues/03-Deque-Double-Ended-Queue/README.md) |
| Monotonic Queue | Sliding window optimization | P0 | [Available](../Ch-13-Queues/04-Monotonic-Queue/README.md) |
| Implementation Patterns | Stack using queues, queue using stacks | P0 | [Available](../Ch-13-Queues/01-Standard-Queue/LeetCode/Implement%20Queue%20using%20Stacks/docs/Approch1.Solution.md) |

## Phase 11 · Recursion

| Topic | Concepts and variations | Priority | Material |
|---|---|:---:|---|
| Recursion Fundamentals | Base case, recursive case, call stack | P0 | [Available](../Ch-16-Recursion/02-Functions-Call-Stack-and-Recursion/Functions-Call-Stack-and-Recursion.md) |
| Linear Recursion | Single recursive call | P0 | [Available](../Ch-16-Recursion/05-Linear-Recursion/README.md) |
| Tree Recursion | Multiple recursive branches | P0 | [Available](../Ch-16-Recursion/README.md#-types-of-recursion-at-a-glance) |
| Head Recursion | Processing after recursive calls | P0 | [Available](../Ch-16-Recursion/05-Linear-Recursion/README.md) |
| Tail Recursion | Processing before the final recursive call | P0 | [Available](../Ch-16-Recursion/05-Linear-Recursion/README.md) |
| Mutual Recursion | Indirect recursive calls | P0 | [Available](../Ch-16-Recursion/README.md#-types-of-recursion-at-a-glance) · [Planned · Mutual Recursion Examples](../Ch-16-Recursion/06-Mutual-Recursion-Examples) |
| Recursive Mathematics | Factorial, Fibonacci, power | P0 | [Available](../Ch-16-Recursion/Practice-Tracker.md) |
| Recursive Arrays | Traversal, searching, reversal | P0 | [Available](../Ch-16-Recursion/04-Basic-Recursion-Implementation-Patterns) · [Planned · Recursive Array Search and Reversal](../Ch-16-Recursion/07-Recursive-Array-Search-and-Reversal) |
| Recursion Trees | Visualization and complexity analysis | P0 | [Available](../Ch-16-Recursion/03-How-to-Think-About-Recursive-Problems) · [Planned · Recursion Tree Complexity](../Ch-16-Recursion/08-Recursion-Tree-Complexity) |

## Phase 12 · Backtracking and Exhaustive Search

| Topic | Concepts and variations | Priority | Material |
|---|---|:---:|---|
| Brute Force | Exhaustive enumeration | P1 | [Available](../Ch-17-Backtracking/01-Backtracking-Basics-and-Template/README.md) |
| Backtracking | Choose, explore, unchoose | P1 | [Available](../Ch-17-Backtracking/01-Backtracking-Basics-and-Template/README.md) |
| State-Space Trees | Decision trees | P1 | [Available](../Ch-17-Backtracking/01-Backtracking-Basics-and-Template/README.md) |
| Subsets | Subsets with and without duplicates | P1 | [Available](../Ch-17-Backtracking/05-LeetCode-Problems/Subsets/docs/Approch2.md) · [Planned · Subsets With Duplicates](../Ch-17-Backtracking/06-Subsets-With-Duplicates) |
| Permutations | Unique and repeated permutations | P1 | [Available](../Ch-17-Backtracking/02-Subsets-and-Permutations/README.md) · [Planned · Permutations With Duplicates](../Ch-17-Backtracking/07-Permutations-With-Duplicates) |
| Combinations | Combination generation | P1 | [Available](../Ch-17-Backtracking/02-Subsets-and-Permutations/README.md) · [Planned · Combination Generation](../Ch-17-Backtracking/08-Combination-Generation) |
| Combination Sum | Multiple variations | P1 | [Planned · Combination Sum Variants](../Ch-17-Backtracking/09-Combination-Sum-Variants) |
| Constraint Problems | N-Queens, Sudoku | P1 | [Available](../Ch-17-Backtracking/04-Classic-Problems/README.md) · [Planned · Sudoku](../Ch-17-Backtracking/10-Sudoku) |
| Grid Problems | Word Search, Rat in a Maze | P1 | [Available](../Ch-17-Backtracking/03-Grid-and-Path-Finding/README.md) · [Planned · Rat in a Maze](../Ch-17-Backtracking/11-Rat-in-a-Maze) |
| Partitioning | Palindrome partitioning | P1 | [Planned · Partitioning](../Ch-17-Backtracking/12-Partitioning) |
| Pruning | Eliminating invalid branches | P1 | [Available](../Ch-17-Backtracking/01-Backtracking-Basics-and-Template/README.md) |
| Branch and Bound | Optimization-based pruning | P1 | [Planned · Branch and Bound](../Ch-17-Backtracking/13-Branch-and-Bound) |

## Phase 13 · Divide and Conquer

| Topic | Concepts and variations | Priority | Material |
|---|---|:---:|---|
| Fundamentals | Divide, solve, combine | P1 | [Available](../Ch-09-Sorting-Algorithms/04-Merge-Sort/README.md) · [Planned · Divide Solve and Combine](../Ch-31-Divide-and-Conquer/01-Divide-Solve-and-Combine) |
| Searching | Binary Search | P1 | [Available](../Ch-08-Searching-Algorithms/02-Binary-Search/README.md) |
| Sorting | Merge Sort, Quick Sort | P1 | [Available 1](../Ch-09-Sorting-Algorithms/04-Merge-Sort/README.md) · [Available 2](../Ch-09-Sorting-Algorithms/05-Quick-Sort/README.md) |
| Inversion Counting | Merge-based inversion counting | P1 | [Planned · Merge Based Inversion Counting](../Ch-31-Divide-and-Conquer/02-Merge-Based-Inversion-Counting) |
| Selection | Quickselect | P1 | [Planned · Quickselect](../Ch-09-Sorting-Algorithms/17-Quickselect) · [Planned · Median of Medians](../Ch-09-Sorting-Algorithms/18-Median-of-Medians) |
| Mathematics | Karatsuba multiplication | P3 | [Planned · Karatsuba Multiplication](../Ch-31-Divide-and-Conquer/03-Karatsuba-Multiplication) |
| Matrix Algorithms | Strassen's Algorithm | P3 | [Planned · Strassen Matrix Multiplication](../Ch-31-Divide-and-Conquer/04-Strassen-Matrix-Multiplication) |
| Geometry | Closest pair of points | P3 | [Planned · Closest Pair of Points](../Ch-35-Computational-Geometry/08-Closest-Pair-of-Points) |
| Optimization | Divide and Conquer DP optimization | P3 | [Planned · Knuth Optimization](../Ch-26-Dynamic-Programming/19-Knuth-Optimization) · [Planned · Divide and Conquer DP Optimization](../Ch-26-Dynamic-Programming/20-Divide-and-Conquer-DP-Optimization) |

## Phase 14 · Greedy Algorithms

| Topic | Concepts and variations | Priority | Material |
|---|---|:---:|---|
| Greedy Fundamentals | Local optimum, global optimum | P1 | [Available](../Ch-25-Greedy-Algorithms/README.md#-when-does-greedy-work) |
| Greedy Choice Property | Validity of local decisions | P1 | [Available](../Ch-25-Greedy-Algorithms/README.md#-when-does-greedy-work) |
| Optimal Substructure | Optimal solutions to subproblems | P1 | [Available](../Ch-25-Greedy-Algorithms/README.md#-when-does-greedy-work) |
| Correctness Proofs | Exchange argument, staying-ahead proof, invariant-based proof | P1 | [Planned · Exchange Argument](../Ch-25-Greedy-Algorithms/04-Exchange-Argument) · [Planned · Staying Ahead](../Ch-25-Greedy-Algorithms/05-Staying-Ahead) · [Planned · Greedy Invariants](../Ch-25-Greedy-Algorithms/06-Greedy-Invariants) |
| Array Greedy | Jump Game, Assign Cookies, Boats to Save People | P1 | [Planned · Jump Game](../Ch-25-Greedy-Algorithms/07-Jump-Game) · [Planned · Assign Cookies](../Ch-25-Greedy-Algorithms/08-Assign-Cookies) · [Planned · Boats to Save People](../Ch-25-Greedy-Algorithms/09-Boats-to-Save-People) |
| String Greedy | Minimum Food Buckets, Partition Labels | P1 | [Planned · Minimum Food Buckets](../Ch-25-Greedy-Algorithms/10-Minimum-Food-Buckets) · [Planned · Partition Labels](../Ch-25-Greedy-Algorithms/11-Partition-Labels) |
| Interval Greedy | Activity Selection, Interval Scheduling | P1 | [Planned · Interval Scheduling and Activity Selection](../Ch-32-Interval-Algorithms-and-Sweep-Line/05-Interval-Scheduling-and-Activity-Selection) |
| Resource Allocation | Fractional Knapsack | P1 | [Planned · Fractional Knapsack](../Ch-25-Greedy-Algorithms/12-Fractional-Knapsack) |
| Scheduling | Job Sequencing, deadline scheduling | P1 | [Planned · Job Sequencing and Deadlines](../Ch-25-Greedy-Algorithms/13-Job-Sequencing-and-Deadlines) |
| Heap-Based Greedy | Huffman Coding, Optimal Merge Pattern | P1 | [Planned · Huffman Coding](../Ch-25-Greedy-Algorithms/14-Huffman-Coding) · [Planned · Optimal Merge Pattern](../Ch-25-Greedy-Algorithms/15-Optimal-Merge-Pattern) |
| Graph Greedy | Dijkstra, Prim, Kruskal, Boruvka | P1 | [Available](../Ch-23-Advanced-Graph-Algorithms/README.md#-shortest-path-algorithms-comparison) · [Planned · Prim](../Ch-23-Advanced-Graph-Algorithms/03-Minimum-Spanning-Trees/01-Prim) · [Planned · Kruskal](../Ch-23-Advanced-Graph-Algorithms/03-Minimum-Spanning-Trees/02-Kruskal) · [Planned · Boruvka](../Ch-23-Advanced-Graph-Algorithms/03-Minimum-Spanning-Trees/03-Boruvka) |
| Advanced Greedy | Matroids, optimization constraints | P3 | [Planned · Matroids and Greedy Constraints](../Ch-25-Greedy-Algorithms/16-Matroids-and-Greedy-Constraints) |
| Greedy Failure Cases | Counterexamples, Coin Change, 0/1 Knapsack | P1 | [Available](../Ch-25-Greedy-Algorithms/README.md#-when-does-greedy-work) · [Planned · Coin Change and Knapsack Counterexamples](../Ch-25-Greedy-Algorithms/17-Coin-Change-and-Knapsack-Counterexamples) |
| Greedy vs DP | Identifying the correct paradigm | P1 | [Available 1](../Ch-25-Greedy-Algorithms/README.md#-when-does-greedy-work) · [Available 2](../Ch-26-Dynamic-Programming/README.md#-the-5-step-dp-framework) · [Planned · Greedy vs DP Decision Cases](../Ch-25-Greedy-Algorithms/18-Greedy-vs-DP-Decision-Cases) |

## Phase 15 · Interval Algorithms and Sweep Line

| Topic | Concepts and variations | Priority | Material |
|---|---|:---:|---|
| Interval Fundamentals | Start, end, overlap | P1 | [Available](../Ch-10-Two-Pointers-and-Sliding-Window/03-LeetCode-Problems/README.md) · [Planned · Interval Bounds and Overlap](../Ch-32-Interval-Algorithms-and-Sweep-Line/01-Interval-Bounds-and-Overlap) |
| Merge Intervals | Combining overlapping intervals | P1 | [Planned · Merge Intervals](../Ch-32-Interval-Algorithms-and-Sweep-Line/02-Merge-Intervals) |
| Insert Interval | Inserting and merging | P1 | [Planned · Insert Interval](../Ch-32-Interval-Algorithms-and-Sweep-Line/03-Insert-Interval) |
| Interval Intersection | Finding common intervals | P1 | [Planned · Interval Intersection](../Ch-32-Interval-Algorithms-and-Sweep-Line/04-Interval-Intersection) |
| Interval Scheduling | Selecting non-overlapping intervals | P1 | [Planned · Interval Scheduling and Activity Selection](../Ch-32-Interval-Algorithms-and-Sweep-Line/05-Interval-Scheduling-and-Activity-Selection) |
| Meeting Rooms | Minimum required resources | P1 | [Planned · Meeting Rooms](../Ch-32-Interval-Algorithms-and-Sweep-Line/06-Meeting-Rooms) |
| Sweep Line | Events and active intervals | P1 | [Planned · Sweep Line](../Ch-32-Interval-Algorithms-and-Sweep-Line/07-Sweep-Line) |
| Event Processing | Start and end events | P1 | [Planned · Event Processing](../Ch-32-Interval-Algorithms-and-Sweep-Line/08-Event-Processing) |
| Coordinate Compression | Compressed coordinates | P1 | [Planned · Coordinate Compression](../Ch-33-Advanced-Problem-Solving-Techniques/02-Coordinate-Compression) |
| Advanced Intervals | Coverage, maximum overlap | P1 | [Planned · Advanced Intervals](../Ch-32-Interval-Algorithms-and-Sweep-Line/09-Advanced-Intervals) |

## Phase 16 · Trees

| Topic | Concepts and variations | Priority | Material |
|---|---|:---:|---|
| Tree Fundamentals | Root, parent, child, leaf, depth, height | P0 | [Available](../Ch-18-Trees/02-Tree-Terminology-and-Key-Concepts/Readme.md) |
| General Trees | N-ary trees | P0 | [Available](../Ch-18-Trees/03-Tree-Types/Readme.md) · [Planned · N ary Tree Operations](../Ch-18-Trees/06-N-ary-Tree-Operations) |
| Binary Trees | Full, complete, perfect, balanced, skewed | P0 | [Available](../Ch-18-Trees/03-Tree-Types/Readme.md) |
| DFS Traversals | Preorder, Inorder, Postorder | P0 | [Available](../Ch-18-Trees/04-Traversals/Readme.md) |
| BFS Traversal | Level-order traversal | P0 | [Available](../Ch-18-Trees/04-Traversals/Readme.md) |
| Advanced Traversals | Morris, zigzag, boundary, vertical traversal | P1 | [Available](../Ch-18-Trees/04-Traversals/Readme.md) · [Planned · Morris Zigzag Boundary and Vertical](../Ch-18-Trees/07-Morris-Zigzag-Boundary-and-Vertical) |
| Tree Problems | Height, diameter, width, path sums | P0 | [Available](../Ch-18-Trees/02-Tree-Terminology-and-Key-Concepts/Readme.md) · [Planned · Diameter Width and Path Sums](../Ch-18-Trees/08-Diameter-Width-and-Path-Sums) |
| Tree Views | Left, right, top and bottom views | P0 | [Planned · Tree Views](../Ch-18-Trees/09-Tree-Views) |
| Ancestor Problems | Lowest Common Ancestor | P1 | [Planned · General Tree LCA](../Ch-18-Trees/10-General-Tree-LCA) |
| Tree Construction | Building trees from traversals | P0 | [Planned · Tree Construction](../Ch-18-Trees/11-Tree-Construction) |
| Serialization | Serialize and deserialize | P0 | [Planned · Serialization](../Ch-18-Trees/12-Serialization) |
| Tree Transformation | Flattening, inversion | P0 | [Planned · Tree Transformation](../Ch-18-Trees/13-Tree-Transformation) |
| Advanced Tree Algorithms | Euler Tour, Binary Lifting | P3 | [Planned · Euler Tour](../Ch-18-Trees/14-Euler-Tour) · [Planned · Binary Lifting](../Ch-18-Trees/15-Binary-Lifting) |
| Tree Decomposition | Heavy-Light and centroid decomposition | P3 | [Planned · Heavy Light Decomposition](../Ch-18-Trees/16-Heavy-Light-Decomposition) · [Planned · Centroid Decomposition](../Ch-18-Trees/17-Centroid-Decomposition) |
| Tree Optimization | Tree DP, rerooting | P3 | [Planned · Subtree DP](../Ch-26-Dynamic-Programming/06-DP-on-Trees/01-Subtree-DP) · [Planned · Rerooting](../Ch-26-Dynamic-Programming/06-DP-on-Trees/02-Rerooting) |

## Phase 17 · Binary Search Trees and Balanced Trees

| Topic | Concepts and variations | Priority | Material |
|---|---|:---:|---|
| BST Fundamentals | Search tree invariant | P1 | [Available](../Ch-19-Binary-Search-Trees/01-BST-Basics-and-Properties/README.md) |
| BST Operations | Search, insert, delete | P1 | [Available](../Ch-19-Binary-Search-Trees/02-BST-Operations-Insert-Delete-Search/README.md) |
| BST Validation | Validating search trees | P1 | [Available](../Ch-19-Binary-Search-Trees/03-Validation-and-LCA/README.md) |
| Ordered Queries | Floor, ceil, predecessor, successor | P1 | [Planned · BST Floor Ceil Predecessor and Successor](../Ch-19-Binary-Search-Trees/06-BST-Floor-Ceil-Predecessor-and-Successor) |
| Order Statistics | Kth smallest and largest | P1 | [Planned · Order Statistics](../Ch-19-Binary-Search-Trees/07-Order-Statistics) |
| AVL Trees | Rotations and balancing | P1 | [Available](../Ch-19-Binary-Search-Trees/04-Self-Balancing-Trees-AVL-and-Red-Black/README.md) · [Planned · AVL Rotations and Balancing](../Ch-19-Binary-Search-Trees/08-AVL-Rotations-and-Balancing) |
| Red-Black Trees | Properties and balancing | P1 | [Available](../Ch-19-Binary-Search-Trees/04-Self-Balancing-Trees-AVL-and-Red-Black/README.md) · [Planned · Red Black Balancing](../Ch-19-Binary-Search-Trees/09-Red-Black-Balancing) |
| Treaps | Randomized balanced trees | P3 | [Planned · Treaps](../Ch-19-Binary-Search-Trees/10-Treaps) |
| Splay Trees | Self-adjusting trees | P3 | [Planned · Splay Trees](../Ch-19-Binary-Search-Trees/11-Splay-Trees) |
| B-Trees | Multiway search trees | P3 | [Planned · B Trees](../Ch-19-Binary-Search-Trees/12-B-Trees) |
| B+ Trees | Database indexing concepts | P3 | [Planned · B+ Trees](../Ch-19-Binary-Search-Trees/13-B-Plus-Trees) |

## Phase 18 · Heaps and Priority Queues

| Topic | Concepts and variations | Priority | Material |
|---|---|:---:|---|
| Binary Heap | Array representation | P1 | [Available](../Ch-20-Heaps-and-Priority-Queues/01-Heap-Representation-and-Heapify/README.md) |
| Min-Heap | Implementation | P1 | [Available](../Ch-20-Heaps-and-Priority-Queues/01-Heap-Representation-and-Heapify/README.md) |
| Max-Heap | Implementation | P1 | [Available](../Ch-20-Heaps-and-Priority-Queues/01-Heap-Representation-and-Heapify/README.md) |
| Heap Operations | Insert, delete, extract, peek | P1 | [Available](../Ch-20-Heaps-and-Priority-Queues/02-Priority-Queue-Operations/README.md) |
| Heapify | Bottom-up heap construction | P1 | [Available](../Ch-20-Heaps-and-Priority-Queues/01-Heap-Representation-and-Heapify/README.md) |
| Heap Sort | Sorting using heaps | P1 | [Planned · Heap Sort](../Ch-09-Sorting-Algorithms/09-Heap-Sort) |
| Top-K Pattern | K largest and smallest elements | P1 | [Available](../Ch-20-Heaps-and-Priority-Queues/03-Top-K-Elements-Pattern/README.md) |
| Two Heaps | Running median | P1 | [Planned · Two Heaps and Running Median](../Ch-20-Heaps-and-Priority-Queues/05-Two-Heaps-and-Running-Median) |
| K-Way Merge | Merging sorted sequences | P1 | [Available](../Ch-11-Linked-Lists/02-Singly-Linked-List/LeetCode/Merge%20k%20Sorted%20Lists/Solution/Approch3.md) |
| Indexed Heap | Priority updates | P1 | [Planned · Indexed Heap](../Ch-20-Heaps-and-Priority-Queues/06-Indexed-Heap) |
| Advanced Heaps | Binomial, Fibonacci, pairing heaps | P3 | [Planned · Binomial Heap](../Ch-20-Heaps-and-Priority-Queues/07-Binomial-Heap) · [Planned · Fibonacci Heap](../Ch-20-Heaps-and-Priority-Queues/08-Fibonacci-Heap) · [Planned · Pairing Heap](../Ch-20-Heaps-and-Priority-Queues/09-Pairing-Heap) |

## Phase 19 · Tries and Advanced String Algorithms

| Topic | Concepts and variations | Priority | Material |
|---|---|:---:|---|
| Prefix Trie | Insert, search, delete | P2 | [Planned · Trie Basics and Implementation](../Ch-21-Tries/01-Trie-Basics-and-Implementation) · [Planned · Prefix Search and Autocomplete](../Ch-21-Tries/02-Prefix-Search-and-Autocomplete) |
| Compressed Trie | Radix trees | P2 | [Planned · Compressed Trie](../Ch-21-Tries/05-Compressed-Trie) |
| XOR Trie | Maximum XOR | P2 | [Planned · Bitwise XOR Trie](../Ch-21-Tries/03-Bitwise-XOR-Trie) |
| Naive Pattern Matching | Basic substring search | P2 | [Available](../Ch-07-Strings/LeetCode/Find%20the%20Index%20of%20the%20First%20Occurrence%20in%20a%20String/Solution.md) |
| KMP | Prefix function | P2 | [Available](../Ch-07-Strings/02-Advanced-String-Matching-KMP-Rabin-Karp-Z/README.md) |
| Rabin-Karp | Rolling hash | P2 | [Available](../Ch-07-Strings/02-Advanced-String-Matching-KMP-Rabin-Karp-Z/README.md) |
| Z-Algorithm | Prefix matching | P2 | [Available](../Ch-07-Strings/02-Advanced-String-Matching-KMP-Rabin-Karp-Z/README.md) |
| Boyer-Moore | Pattern matching | P2 | [Planned · Boyer Moore](../Ch-21-Tries/06-Boyer-Moore) |
| Manacher's Algorithm | Palindrome processing | P2 | [Available](../Ch-07-Strings/03-Palindromic-Algorithms-Manacher/README.md) |
| Aho-Corasick | Multiple pattern matching | P2 | [Planned · Aho Corasick](../Ch-21-Tries/07-Aho-Corasick) |
| Suffix Array | Sorted suffix representation | P3 | [Planned · Suffix Array](../Ch-21-Tries/08-Suffix-Array) |
| LCP Array | Longest common prefixes | P3 | [Planned · LCP Array](../Ch-21-Tries/09-LCP-Array) |
| Suffix Tree | Advanced substring queries | P3 | [Planned · Suffix Tree](../Ch-21-Tries/10-Suffix-Tree) |
| Suffix Automaton | Substring state representation | P3 | [Planned · Suffix Automaton](../Ch-21-Tries/11-Suffix-Automaton) |
| Booth's Algorithm | Minimum lexicographic rotation | P2 | [Planned · Booths Algorithm](../Ch-21-Tries/12-Booths-Algorithm) |

## Phase 20 · Graph Fundamentals

| Topic | Concepts and variations | Priority | Material |
|---|---|:---:|---|
| Graph Types | Directed, undirected, weighted, unweighted | P1 | [Available](../Ch-22-Graphs-Basics-and-Traversal/README.md#-adjacency-matrix-vs-adjacency-list) · [Planned · Graph Types and Edge Lists](../Ch-22-Graphs-Basics-and-Traversal/07-Graph-Types-and-Edge-Lists) |
| Graph Representation | Adjacency list, matrix, edge list | P1 | [Available](../Ch-22-Graphs-Basics-and-Traversal/README.md#-adjacency-matrix-vs-adjacency-list) · [Planned · Graph Representations](../Ch-22-Graphs-Basics-and-Traversal/01-Graph-Representations) |
| BFS | Breadth-First Search | P1 | [Planned · Breadth First Search BFS](../Ch-22-Graphs-Basics-and-Traversal/02-Breadth-First-Search-BFS) |
| DFS | Depth-First Search | P1 | [Planned · Depth First Search DFS](../Ch-22-Graphs-Basics-and-Traversal/03-Depth-First-Search-DFS) |
| Multi-Source BFS | Multiple starting nodes | P1 | [Planned · Multi Source BFS](../Ch-22-Graphs-Basics-and-Traversal/08-Multi-Source-BFS) |
| Bidirectional BFS | Search from both directions | P1 | [Planned · Bidirectional BFS](../Ch-22-Graphs-Basics-and-Traversal/09-Bidirectional-BFS) |
| Connected Components | Component identification | P1 | [Planned · Connected Components](../Ch-22-Graphs-Basics-and-Traversal/05-Connected-Components-and-Bipartite/01-Connected-Components) |
| Flood Fill | Grid traversal | P1 | [Planned · Flood Fill](../Ch-22-Graphs-Basics-and-Traversal/10-Flood-Fill) |
| Cycle Detection | Directed and undirected graphs | P1 | [Planned · Cycle Detection](../Ch-22-Graphs-Basics-and-Traversal/04-Cycle-Detection) |
| Bipartite Graphs | BFS and DFS coloring | P1 | [Planned · Bipartite Graphs](../Ch-22-Graphs-Basics-and-Traversal/05-Connected-Components-and-Bipartite/02-Bipartite-Graphs) |
| DAG | Directed Acyclic Graph | P1 | [Planned · DAG](../Ch-22-Graphs-Basics-and-Traversal/11-DAG) |
| Topological Sorting | Kahn's Algorithm, DFS approach | P1 | [Planned · Topological Sort and Kahns](../Ch-23-Advanced-Graph-Algorithms/01-Topological-Sort-and-Kahns) |

## Phase 21 · Advanced Graph Algorithms

| Topic | Concepts and variations | Priority | Material |
|---|---|:---:|---|
| Unweighted Shortest Path | BFS | P2 | [Planned · Breadth First Search BFS](../Ch-22-Graphs-Basics-and-Traversal/02-Breadth-First-Search-BFS) |
| Binary Weighted Shortest Path | 0-1 BFS | P2 | [Planned · Zero One BFS](../Ch-23-Advanced-Graph-Algorithms/06-Zero-One-BFS) |
| DAG Shortest Path | Topological ordering | P2 | [Planned · DAG Shortest Path](../Ch-23-Advanced-Graph-Algorithms/07-DAG-Shortest-Path) |
| Non-Negative Weighted Paths | Dijkstra | P2 | [Available](../Ch-23-Advanced-Graph-Algorithms/README.md#-shortest-path-algorithms-comparison) · [Planned · Dijkstra](../Ch-23-Advanced-Graph-Algorithms/02-Shortest-Paths-Dijkstra-Bellman-Floyd/01-Dijkstra) |
| Negative Edge Weights | Bellman-Ford | P2 | [Available](../Ch-23-Advanced-Graph-Algorithms/README.md#-shortest-path-algorithms-comparison) · [Planned · Bellman Ford](../Ch-23-Advanced-Graph-Algorithms/02-Shortest-Paths-Dijkstra-Bellman-Floyd/02-Bellman-Ford) |
| All-Pairs Shortest Path | Floyd-Warshall, Johnson's Algorithm | P2 | [Available](../Ch-23-Advanced-Graph-Algorithms/README.md#-shortest-path-algorithms-comparison) · [Planned · Floyd Warshall](../Ch-23-Advanced-Graph-Algorithms/02-Shortest-Paths-Dijkstra-Bellman-Floyd/03-Floyd-Warshall) · [Planned · Johnsons Algorithm](../Ch-23-Advanced-Graph-Algorithms/02-Shortest-Paths-Dijkstra-Bellman-Floyd/04-Johnsons-Algorithm) |
| Heuristic Search | A* Search | P2 | [Planned · A Star Search](../Ch-23-Advanced-Graph-Algorithms/08-A-Star-Search) |
| Minimum Spanning Tree | Prim, Kruskal, Boruvka | P2 | [Planned · Prim](../Ch-23-Advanced-Graph-Algorithms/03-Minimum-Spanning-Trees/01-Prim) · [Planned · Kruskal](../Ch-23-Advanced-Graph-Algorithms/03-Minimum-Spanning-Trees/02-Kruskal) · [Planned · Boruvka](../Ch-23-Advanced-Graph-Algorithms/03-Minimum-Spanning-Trees/03-Boruvka) |
| Strongly Connected Components | Kosaraju, Tarjan | P2 | [Planned · Kosaraju](../Ch-23-Advanced-Graph-Algorithms/04-Bridges-and-SCC/01-Kosaraju) · [Planned · Tarjan](../Ch-23-Advanced-Graph-Algorithms/04-Bridges-and-SCC/02-Tarjan) |
| Critical Connections | Bridges, articulation points | P2 | [Planned · Bridges and Articulation Points](../Ch-23-Advanced-Graph-Algorithms/04-Bridges-and-SCC/03-Bridges-and-Articulation-Points) |
| Eulerian Paths | Hierholzer's Algorithm | P2 | [Planned · Hierholzer](../Ch-23-Advanced-Graph-Algorithms/09-Hierholzer) |
| Hamiltonian Paths | Backtracking, bitmask DP | P2 | [Planned · Hamiltonian Backtracking and Bitmask DP](../Ch-23-Advanced-Graph-Algorithms/10-Hamiltonian-Backtracking-and-Bitmask-DP) |
| Network Flow | Ford-Fulkerson, Edmonds-Karp, Dinic | P3 | [Planned · Ford Fulkerson](../Ch-23-Advanced-Graph-Algorithms/11-Ford-Fulkerson) · [Planned · Edmonds Karp](../Ch-23-Advanced-Graph-Algorithms/12-Edmonds-Karp) · [Planned · Dinic](../Ch-23-Advanced-Graph-Algorithms/13-Dinic) |
| Minimum Cut | Max-flow min-cut theorem | P3 | [Planned · Minimum Cut](../Ch-23-Advanced-Graph-Algorithms/14-Minimum-Cut) |
| Bipartite Matching | Kuhn's Algorithm, Hopcroft-Karp | P3 | [Planned · Kuhn Matching](../Ch-23-Advanced-Graph-Algorithms/15-Kuhn-Matching) · [Planned · Hopcroft Karp](../Ch-23-Advanced-Graph-Algorithms/16-Hopcroft-Karp) |
| Assignment Problem | Hungarian Algorithm | P3 | [Planned · Hungarian Algorithm](../Ch-23-Advanced-Graph-Algorithms/17-Hungarian-Algorithm) |
| Advanced Flow | Minimum-cost maximum-flow | P3 | [Planned · Minimum Cost Maximum Flow](../Ch-23-Advanced-Graph-Algorithms/18-Minimum-Cost-Maximum-Flow) |

## Phase 22 · Disjoint Set Union

| Topic | Concepts and variations | Priority | Material |
|---|---|:---:|---|
| Union-Find | Union and Find operations | P1 | [Available](../Ch-24-Disjoint-Set-Union-DSU/01-DSU-Implementation/disjoint_set.js) |
| Path Compression | Optimized parent lookup | P1 | [Available](../Ch-24-Disjoint-Set-Union-DSU/README.md#-the-dual-optimizations) |
| Union by Rank | Tree optimization | P1 | [Available](../Ch-24-Disjoint-Set-Union-DSU/README.md#-the-dual-optimizations) |
| Union by Size | Component optimization | P1 | [Available](../Ch-24-Disjoint-Set-Union-DSU/README.md#-the-dual-optimizations) · [Planned · Union by Size](../Ch-24-Disjoint-Set-Union-DSU/04-Union-by-Size) |
| Graph Connectivity | Dynamic connectivity | P1 | [Planned · Graph Connectivity](../Ch-24-Disjoint-Set-Union-DSU/02-Applications-and-Cycle-Detection/01-Graph-Connectivity) |
| Cycle Detection | Undirected graphs | P1 | [Planned · Undirected Cycle Detection](../Ch-24-Disjoint-Set-Union-DSU/02-Applications-and-Cycle-Detection/02-Undirected-Cycle-Detection) |
| Kruskal's Algorithm | MST integration | P1 | [Planned · Prim](../Ch-23-Advanced-Graph-Algorithms/03-Minimum-Spanning-Trees/01-Prim) · [Planned · Kruskal](../Ch-23-Advanced-Graph-Algorithms/03-Minimum-Spanning-Trees/02-Kruskal) · [Planned · Boruvka](../Ch-23-Advanced-Graph-Algorithms/03-Minimum-Spanning-Trees/03-Boruvka) |
| Rollback DSU | Undoable union operations | P3 | [Planned · Rollback DSU](../Ch-24-Disjoint-Set-Union-DSU/05-Rollback-DSU) |
| Offline Connectivity | Batch connectivity queries | P3 | [Planned · Offline Connectivity](../Ch-24-Disjoint-Set-Union-DSU/06-Offline-Connectivity) |

## Phase 23 · Dynamic Programming

| Topic | Concepts and variations | Priority | Material |
|---|---|:---:|---|
| DP Fundamentals | Overlapping subproblems, optimal substructure | P1 | [Available](../Ch-26-Dynamic-Programming/README.md#-the-5-step-dp-framework) |
| State Design | State definition and transitions | P1 | [Available](../Ch-26-Dynamic-Programming/README.md#-the-5-step-dp-framework) |
| Memoization | Top-down DP | P1 | [Available](../Ch-26-Dynamic-Programming/README.md#-the-5-step-dp-framework) · [Planned · Memoization](../Ch-26-Dynamic-Programming/11-Memoization) |
| Tabulation | Bottom-up DP | P1 | [Available](../Ch-26-Dynamic-Programming/README.md#-the-5-step-dp-framework) · [Planned · Tabulation](../Ch-26-Dynamic-Programming/12-Tabulation) |
| Space Optimization | Rolling arrays | P1 | [Available](../Ch-26-Dynamic-Programming/README.md#-the-5-step-dp-framework) · [Planned · Rolling Arrays](../Ch-26-Dynamic-Programming/13-Rolling-Arrays) |
| 1D DP | Fibonacci, Climbing Stairs, House Robber | P1 | [Planned · 1D DP](../Ch-26-Dynamic-Programming/02-1D-DP) |
| 2D DP | Grid-based problems | P1 | [Planned · 2D and Grid DP](../Ch-26-Dynamic-Programming/03-2D-and-Grid-DP) |
| 0/1 Knapsack | Include-exclude decisions | P1 | [Planned · Zero One Knapsack](../Ch-26-Dynamic-Programming/04-Knapsack-and-Subsets/01-Zero-One-Knapsack) |
| Unbounded Knapsack | Repeated item selection | P1 | [Planned · Unbounded Knapsack](../Ch-26-Dynamic-Programming/04-Knapsack-and-Subsets/02-Unbounded-Knapsack) |
| Bounded Knapsack | Limited quantities | P1 | [Planned · Bounded Knapsack](../Ch-26-Dynamic-Programming/04-Knapsack-and-Subsets/03-Bounded-Knapsack) |
| Subset DP | Subset Sum, Equal Partition | P1 | [Planned · Subset DP](../Ch-26-Dynamic-Programming/04-Knapsack-and-Subsets/04-Subset-DP) |
| Coin Change | Minimum coins, number of combinations | P1 | [Planned · Coin Change](../Ch-26-Dynamic-Programming/04-Knapsack-and-Subsets/05-Coin-Change) |
| String DP | LCS, Edit Distance | P1 | [Planned · Longest Common Subsequence](../Ch-26-Dynamic-Programming/05-String-DP/01-Longest-Common-Subsequence) · [Planned · Edit Distance](../Ch-26-Dynamic-Programming/05-String-DP/02-Edit-Distance) |
| Sequence DP | LIS, LDS, bitonic subsequence | P1 | [Planned · LIS LDS and Bitonic Subsequence](../Ch-26-Dynamic-Programming/14-LIS-LDS-and-Bitonic-Subsequence) |
| Palindrome DP | Subsequence, partitioning | P1 | [Planned · Palindromic Subsequence and Partitioning](../Ch-26-Dynamic-Programming/05-String-DP/03-Palindromic-Subsequence-and-Partitioning) |
| Interval DP | Matrix Chain Multiplication, Burst Balloons | P1 | [Planned · Matrix Chain Multiplication](../Ch-26-Dynamic-Programming/07-Partition-DP-MCM/01-Matrix-Chain-Multiplication) · [Planned · Burst Balloons](../Ch-26-Dynamic-Programming/07-Partition-DP-MCM/02-Burst-Balloons) |
| State Machine DP | Stock trading | P2 | [Planned · State Machine DP](../Ch-26-Dynamic-Programming/15-State-Machine-DP) |
| Tree DP | Subtree optimization | P2 | [Planned · Subtree DP](../Ch-26-Dynamic-Programming/06-DP-on-Trees/01-Subtree-DP) |
| Rerooting DP | Changing tree roots | P2 | [Planned · Rerooting](../Ch-26-Dynamic-Programming/06-DP-on-Trees/02-Rerooting) |
| DAG DP | Dependency-based transitions | P2 | [Planned · DAG DP](../Ch-26-Dynamic-Programming/16-DAG-DP) |
| Bitmask DP | Subset states, TSP | P2 | [Available](../Ch-26-Dynamic-Programming/08-Bitmask-DP/README.md) |
| Digit DP | Digit-based constraints | P2 | [Available](../Ch-26-Dynamic-Programming/09-Digit-DP/README.md) |
| Probability DP | Probability and expected values | P3 | [Planned · Probability DP](../Ch-26-Dynamic-Programming/17-Probability-DP) |
| Profile DP | Grid state compression | P3 | [Planned · Profile DP](../Ch-26-Dynamic-Programming/18-Profile-DP) |
| Advanced DP Optimization | Knuth, Divide and Conquer optimization | P3 | [Planned · Knuth Optimization](../Ch-26-Dynamic-Programming/19-Knuth-Optimization) · [Planned · Divide and Conquer DP Optimization](../Ch-26-Dynamic-Programming/20-Divide-and-Conquer-DP-Optimization) |
| Convex Hull Trick | Optimized transitions | P3 | [Planned · Convex Hull Trick](../Ch-26-Dynamic-Programming/21-Convex-Hull-Trick) |

## Phase 24 · Bit Manipulation

| Topic | Concepts and variations | Priority | Material |
|---|---|:---:|---|
| Binary Representation | Signed, unsigned, two's complement | P1 | [Planned · Binary Representation](../Ch-27-Bit-Manipulation/01-Bitwise-Operators-and-Tricks/01-Binary-Representation) |
| Bitwise Operators | AND, OR, XOR, NOT, shifts | P1 | [Available](../Ch-27-Bit-Manipulation/README.md#-essential-bitwise-tricks-cheatsheet) |
| Bit Operations | Set, clear, toggle, check | P1 | [Available](../Ch-27-Bit-Manipulation/README.md#-essential-bitwise-tricks-cheatsheet) · [Planned · Set Clear and Toggle](../Ch-27-Bit-Manipulation/04-Set-Clear-and-Toggle) |
| Bit Counting | Brian Kernighan's Algorithm | P1 | [Available](../Ch-27-Bit-Manipulation/README.md#-essential-bitwise-tricks-cheatsheet) · [Planned · Brian Kernighan Bit Counting](../Ch-27-Bit-Manipulation/05-Brian-Kernighan-Bit-Counting) |
| Bit Tricks | Power of two, lowest set bit | P1 | [Available](../Ch-27-Bit-Manipulation/README.md#-essential-bitwise-tricks-cheatsheet) |
| XOR Patterns | Cancellation, missing numbers, single numbers | P1 | [Available](../Ch-27-Bit-Manipulation/README.md#-essential-bitwise-tricks-cheatsheet) · [Planned · XOR Cancellation and Missing Numbers](../Ch-27-Bit-Manipulation/01-Bitwise-Operators-and-Tricks/02-XOR-Cancellation-and-Missing-Numbers) |
| Bitmasking | State representation | P1 | [Available](../Ch-26-Dynamic-Programming/08-Bitmask-DP/README.md) |
| Subset Enumeration | Enumerating masks and submasks | P1 | [Available](../Ch-26-Dynamic-Programming/08-Bitmask-DP/README.md) · [Planned · Submask Enumeration](../Ch-27-Bit-Manipulation/06-Submask-Enumeration) |
| XOR Basis | Linear basis | P1 | [Planned · XOR Basis](../Ch-27-Bit-Manipulation/07-XOR-Basis) |
| Advanced Bit Algorithms | SOS DP, bitmask DP | P1 | [Available](../Ch-26-Dynamic-Programming/08-Bitmask-DP/README.md) · [Planned · SOS DP](../Ch-27-Bit-Manipulation/08-SOS-DP) |

## Phase 25 · Mathematics and Number Theory

| Topic | Concepts and variations | Priority | Material |
|---|---|:---:|---|
| Mathematical Foundations | Arithmetic, logarithms, modular arithmetic | P2 | [Available](../Ch-03-Basic-Programming-Questions/README.md) · [Planned · Logarithms and Modular Arithmetic](../Ch-30-Math-and-Number-Theory-for-DSA/08-Logarithms-and-Modular-Arithmetic) |
| GCD and LCM | Euclidean Algorithm | P2 | [Available](../Ch-30-Math-and-Number-Theory-for-DSA/01-GCD-LCM-and-Euclidean-Algorithm) |
| Extended GCD | Extended Euclidean Algorithm | P2 | [Available](../Ch-30-Math-and-Number-Theory-for-DSA/01-GCD-LCM-and-Euclidean-Algorithm) · [Planned · Extended Euclidean Algorithm](../Ch-30-Math-and-Number-Theory-for-DSA/09-Extended-Euclidean-Algorithm) |
| Prime Numbers | Trial division | P2 | [Available](../Ch-30-Math-and-Number-Theory-for-DSA/02-Primes-and-Sieve-of-Eratosthenes) |
| Prime Factorization | Factorization algorithms | P2 | [Planned · Prime Factorization](../Ch-30-Math-and-Number-Theory-for-DSA/10-Prime-Factorization) |
| Sieves | Eratosthenes, segmented sieve, linear sieve | P2 | [Available](../Ch-30-Math-and-Number-Theory-for-DSA/02-Primes-and-Sieve-of-Eratosthenes) · [Planned · Segmented Sieve](../Ch-30-Math-and-Number-Theory-for-DSA/11-Segmented-Sieve) · [Planned · Linear Sieve](../Ch-30-Math-and-Number-Theory-for-DSA/12-Linear-Sieve) |
| Exponentiation | Binary exponentiation | P2 | [Available](../Ch-30-Math-and-Number-Theory-for-DSA/03-Fast-Modular-Exponentiation) |
| Modular Exponentiation | Fast modular power | P2 | [Available](../Ch-30-Math-and-Number-Theory-for-DSA/03-Fast-Modular-Exponentiation) |
| Modular Inverse | Extended GCD, Fermat's Little Theorem | P2 | [Planned · Modular Arithmetic and Fermat Inverse](../Ch-30-Math-and-Number-Theory-for-DSA/04-Modular-Arithmetic-and-Fermat-Inverse) |
| Number Theory | Euler's Totient Function | P2 | [Planned · Euler Totient](../Ch-30-Math-and-Number-Theory-for-DSA/13-Euler-Totient) |
| Modular Equations | Chinese Remainder Theorem | P2 | [Planned · Chinese Remainder Theorem](../Ch-30-Math-and-Number-Theory-for-DSA/14-Chinese-Remainder-Theorem) |
| Combinatorics | Permutations, combinations | P2 | [Available](../Ch-17-Backtracking/02-Subsets-and-Permutations/README.md) · [Planned · Combinatorial Counting](../Ch-30-Math-and-Number-Theory-for-DSA/05-Combinatorics-and-Catalan-Numbers/02-Combinatorial-Counting) |
| Counting | Inclusion-exclusion, pigeonhole principle | P2 | [Planned · Inclusion Exclusion and Pigeonhole](../Ch-30-Math-and-Number-Theory-for-DSA/15-Inclusion-Exclusion-and-Pigeonhole) |
| Mathematical Sequences | Fibonacci, Catalan Numbers | P2 | [Available](../Ch-16-Recursion/geeksforgeeks/Fibonacci%20Series/Solution.md) · [Planned · Catalan Numbers](../Ch-30-Math-and-Number-Theory-for-DSA/05-Combinatorics-and-Catalan-Numbers/01-Catalan-Numbers) |
| Matrix Exponentiation | Fast recurrence computation | P2 | [Planned · Matrix Exponentiation](../Ch-30-Math-and-Number-Theory-for-DSA/16-Matrix-Exponentiation) |
| Advanced Primality | Miller-Rabin | P3 | [Planned · Miller Rabin](../Ch-30-Math-and-Number-Theory-for-DSA/17-Miller-Rabin) |
| Advanced Factorization | Pollard's Rho | P3 | [Planned · Pollards Rho](../Ch-30-Math-and-Number-Theory-for-DSA/18-Pollards-Rho) |
| Polynomial Algorithms | FFT, NTT | P3 | [Planned · FFT](../Ch-30-Math-and-Number-Theory-for-DSA/19-FFT) · [Planned · NTT](../Ch-30-Math-and-Number-Theory-for-DSA/20-NTT) |

## Phase 26 · Advanced Data Structures

| Topic | Concepts and variations | Priority | Material |
|---|---|:---:|---|
| Segment Tree | Range queries, point updates | P2 | [Available](../Ch-28-Advanced-Data-Structures/01-Segment-Trees/segment_tree.js) |
| Lazy Segment Tree | Range updates | P2 | [Planned · Lazy Segment Tree](../Ch-28-Advanced-Data-Structures/01-Segment-Trees/01-Lazy-Segment-Tree) |
| Persistent Segment Tree | Historical versions | P2 | [Planned · Persistent Segment Tree](../Ch-28-Advanced-Data-Structures/01-Segment-Trees/02-Persistent-Segment-Tree) |
| Fenwick Tree | Binary Indexed Tree | P2 | [Available](../Ch-28-Advanced-Data-Structures/README.md#-range-query-structures-comparison) · [Planned · Binary Indexed Trees Fenwick](../Ch-28-Advanced-Data-Structures/02-Binary-Indexed-Trees-Fenwick) |
| Sparse Table | Static range queries | P2 | [Available](../Ch-28-Advanced-Data-Structures/README.md#-range-query-structures-comparison) · [Planned · Sparse Table RMQ](../Ch-28-Advanced-Data-Structures/03-Sparse-Table-RMQ) |
| Square Root Decomposition | Block-based queries | P2 | [Planned · Square Root Decomposition](../Ch-28-Advanced-Data-Structures/06-Square-Root-Decomposition) |
| Order Statistics Tree | Rank and selection | P2 | [Planned · Order Statistics Tree](../Ch-28-Advanced-Data-Structures/07-Order-Statistics-Tree) |
| Skip List | Probabilistic ordered structure | P2 | [Available](../Ch-28-Advanced-Data-Structures/04-Skip-Lists-and-Probabilistic-DS/README.md) |
| Bloom Filter | Probabilistic membership | P2 | [Available](../Ch-28-Advanced-Data-Structures/04-Skip-Lists-and-Probabilistic-DS/README.md) |
| LRU Cache | Hash map and doubly linked list | P2 | [Planned · LRU Cache](../Ch-28-Advanced-Data-Structures/08-LRU-Cache) |
| LFU Cache | Frequency-based eviction | P2 | [Planned · LFU Cache](../Ch-28-Advanced-Data-Structures/09-LFU-Cache) |
| Li Chao Tree | Line-based optimization | P3 | [Planned · Li Chao Tree](../Ch-28-Advanced-Data-Structures/10-Li-Chao-Tree) |
| Wavelet Tree | Range order statistics | P3 | [Planned · Wavelet Tree](../Ch-28-Advanced-Data-Structures/11-Wavelet-Tree) |

## Phase 27 · Advanced Problem-Solving Techniques

| Topic | Concepts and variations | Priority | Material |
|---|---|:---:|---|
| Meet in the Middle | Split-and-combine enumeration | P2 | [Planned · Meet in the Middle](../Ch-33-Advanced-Problem-Solving-Techniques/01-Meet-in-the-Middle) |
| Coordinate Compression | Rank-based mapping | P2 | [Planned · Coordinate Compression](../Ch-33-Advanced-Problem-Solving-Techniques/02-Coordinate-Compression) |
| Offline Queries | Batch processing | P2 | [Planned · Offline Queries](../Ch-33-Advanced-Problem-Solving-Techniques/03-Offline-Queries) |
| Mo's Algorithm | Offline range queries | P2 | [Planned · Mos Algorithm](../Ch-33-Advanced-Problem-Solving-Techniques/04-Mos-Algorithm) |
| Contribution Technique | Element contribution counting | P2 | [Planned · Contribution Technique](../Ch-33-Advanced-Problem-Solving-Techniques/05-Contribution-Technique) |
| Small-to-Large Merging | Efficient collection merging | P2 | [Planned · Small to Large Merging](../Ch-33-Advanced-Problem-Solving-Techniques/06-Small-to-Large-Merging) |
| Monotonic Optimization | Monotonic queues and stacks | P2 | [Available](../Ch-13-Queues/04-Monotonic-Queue/README.md) · [Planned · Monotonic Stack Optimization](../Ch-33-Advanced-Problem-Solving-Techniques/07-Monotonic-Stack-Optimization) |
| Convex Hull Trick | Linear optimization | P2 | [Planned · Convex Hull Trick](../Ch-26-Dynamic-Programming/21-Convex-Hull-Trick) |
| Parallel Binary Search | Offline answer searching | P3 | [Planned · Parallel Binary Search](../Ch-33-Advanced-Problem-Solving-Techniques/08-Parallel-Binary-Search) |
| State Compression | Compact state representation | P2 | [Available](../Ch-26-Dynamic-Programming/08-Bitmask-DP/README.md) |

## Phase 28 · Randomized and Probabilistic Algorithms

| Topic | Concepts and variations | Priority | Material |
|---|---|:---:|---|
| Randomized Sorting | Randomized Quick Sort | P3 | [Available](../Ch-09-Sorting-Algorithms/05-Quick-Sort/README.md) · [Planned · Randomized Quick Sort](../Ch-34-Randomized-and-Probabilistic-Algorithms/01-Randomized-Quick-Sort) |
| Randomized Selection | Randomized Quickselect | P3 | [Planned · Randomized Quickselect](../Ch-34-Randomized-and-Probabilistic-Algorithms/02-Randomized-Quickselect) |
| Random Sampling | Reservoir Sampling | P3 | [Planned · Reservoir Sampling](../Ch-34-Randomized-and-Probabilistic-Algorithms/03-Reservoir-Sampling) |
| Shuffling | Fisher-Yates Shuffle | P3 | [Planned · Fisher Yates Shuffle](../Ch-34-Randomized-and-Probabilistic-Algorithms/04-Fisher-Yates-Shuffle) |
| Randomized Hashing | Collision reduction | P3 | [Planned · Randomized Hashing](../Ch-34-Randomized-and-Probabilistic-Algorithms/05-Randomized-Hashing) |
| Monte Carlo Algorithms | Probabilistic correctness | P3 | [Planned · Monte Carlo Algorithms](../Ch-34-Randomized-and-Probabilistic-Algorithms/06-Monte-Carlo-Algorithms) |
| Las Vegas Algorithms | Randomized runtime | P3 | [Planned · Las Vegas Algorithms](../Ch-34-Randomized-and-Probabilistic-Algorithms/07-Las-Vegas-Algorithms) |
| Probabilistic Structures | Bloom Filters, Skip Lists | P3 | [Available](../Ch-28-Advanced-Data-Structures/04-Skip-Lists-and-Probabilistic-DS/README.md) |

## Phase 29 · Computational Geometry

| Topic | Concepts and variations | Priority | Material |
|---|---|:---:|---|
| Geometry Fundamentals | Points, vectors, distances | P3 | [Planned · Geometry Fundamentals](../Ch-35-Computational-Geometry/01-Geometry-Fundamentals) |
| Orientation | Cross product, clockwise and counterclockwise | P3 | [Planned · Orientation](../Ch-35-Computational-Geometry/02-Orientation) |
| Line Algorithms | Intersection, point on segment | P3 | [Planned · Line Algorithms](../Ch-35-Computational-Geometry/03-Line-Algorithms) |
| Polygon Algorithms | Area, point in polygon | P3 | [Planned · Polygon Algorithms](../Ch-35-Computational-Geometry/04-Polygon-Algorithms) |
| Convex Hull | Graham Scan, Jarvis March, Monotone Chain | P3 | [Planned · Graham Scan](../Ch-35-Computational-Geometry/05-Graham-Scan) · [Planned · Jarvis March](../Ch-35-Computational-Geometry/06-Jarvis-March) · [Planned · Monotone Chain](../Ch-35-Computational-Geometry/07-Monotone-Chain) |
| Closest Pair | Divide and Conquer | P3 | [Planned · Closest Pair of Points](../Ch-35-Computational-Geometry/08-Closest-Pair-of-Points) |
| Rotating Calipers | Convex polygon optimization | P3 | [Planned · Rotating Calipers](../Ch-35-Computational-Geometry/09-Rotating-Calipers) |
| Geometric Sweep Line | Intersection processing | P3 | [Planned · Segment Intersection Sweep Line](../Ch-35-Computational-Geometry/10-Segment-Intersection-Sweep-Line) |

## Phase 30 · Game Theory and Computational Complexity

| Topic | Concepts and variations | Priority | Material |
|---|---|:---:|---|
| Game Theory | Winning and losing states | P3 | [Available](../Ch-36-Game-Theory-and-Computational-Complexity/01-Game-Theory/LeetCode/Stone%20Game/Solution/Approch1/Approch1.md) · [Planned · Winning and Losing States](../Ch-36-Game-Theory-and-Computational-Complexity/01-Game-Theory/01-Winning-and-Losing-States) |
| Nim Game | XOR-based strategy | P3 | [Available](../Ch-30-Math-and-Number-Theory-for-DSA/README.md#-core-mathematical-paradigms) · [Planned · Game Theory and Nim Sum](../Ch-30-Math-and-Number-Theory-for-DSA/06-Game-Theory-and-Nim-Sum) |
| Sprague-Grundy | Impartial combinatorial games | P3 | [Planned · Sprague Grundy](../Ch-36-Game-Theory-and-Computational-Complexity/02-Sprague-Grundy) |
| Minimax | Adversarial search | P3 | [Planned · Minimax](../Ch-36-Game-Theory-and-Computational-Complexity/03-Minimax) |
| Alpha-Beta Pruning | Game tree optimization | P3 | [Planned · Alpha Beta Pruning](../Ch-36-Game-Theory-and-Computational-Complexity/04-Alpha-Beta-Pruning) |
| Complexity Classes | P, NP, NP-hard, NP-complete | P3 | [Planned · Complexity Classes](../Ch-36-Game-Theory-and-Computational-Complexity/05-Complexity-Classes) |
| Reductions | Problem transformations | P3 | [Planned · Reductions](../Ch-36-Game-Theory-and-Computational-Complexity/06-Reductions) |
| Approximation Algorithms | Approximation ratios | P3 | [Planned · Approximation Algorithms](../Ch-36-Game-Theory-and-Computational-Complexity/07-Approximation-Algorithms) |
| Heuristics | Practical non-optimal strategies | P3 | [Planned · Heuristics](../Ch-36-Game-Theory-and-Computational-Complexity/08-Heuristics) |

## Phase 31 · Interview and Competitive Programming Mastery

| Topic | Concepts and variations | Priority | Material |
|---|---|:---:|---|
| Pattern Recognition | Identifying reusable patterns | P0 | [Available](../Ch-29-DSA-Patterns-and-Interview-Roadmap/README.md#-the-14-essential-leetcode-patterns) |
| Constraint Analysis | Selecting appropriate complexity | P0 | [Available](../Ch-05-Time-and-Space-Complexity/Constraints-in-DSA/README.md) |
| Brute Force to Optimal | Progressive solution development | P0 | [Available](../Ch-10-Two-Pointers-and-Sliding-Window/02_Sliding_Window/Readme.md#23-brute-force-vs-sliding-window) |
| Problem Classification | Data structure and algorithm selection | P0 | [Available](../Ch-29-DSA-Patterns-and-Interview-Roadmap/README.md#-the-14-essential-leetcode-patterns) |
| Interview Preparation | Communication, dry runs, edge cases | P0 | [Available](./Zero-to-Monster.md) |
| Problem Roadmaps | Easy, Medium and Hard progression | P0 | [Available](../Abhishek%20tracker.md) |
| Blind 75 | Curated problem checklist | P0 | [Planned · Blind 75 and NeetCode 150 Tracker](../Ch-29-DSA-Patterns-and-Interview-Roadmap/02-Blind-75-and-NeetCode-150-Tracker) |
| NeetCode 150 | Curated problem checklist | P0 | [Planned · Blind 75 and NeetCode 150 Tracker](../Ch-29-DSA-Patterns-and-Interview-Roadmap/02-Blind-75-and-NeetCode-150-Tracker) |
| LeetCode Patterns | Topic-wise problem organization | P0 | [Available](../Ch-29-DSA-Patterns-and-Interview-Roadmap/README.md#-the-14-essential-leetcode-patterns) |
| Competitive Programming | Mixed problems and advanced patterns | P0 | [Planned · Competitive Programming](../Ch-29-DSA-Patterns-and-Interview-Roadmap/05-Competitive-Programming) |
| Revision | Topic-wise revision checklists | P0 | [Available](./Zero-to-Monster.md) |
| Mock Interviews | Structured practice | P0 | [Available](./Zero-to-Monster.md) · [Planned · Structured Mock Interview Exercises](../Ch-29-DSA-Patterns-and-Interview-Roadmap/06-Structured-Mock-Interview-Exercises) |

## Practice and review

- [Abhishek’s tracker](../Abhishek%20tracker.md) links to local material where available.
- [Akanksha’s tracker](../Akanksha%20tracker.md) uses the same question list and independent completion status.
- [Repository organization audit](./Repository-Audit.md) records migrated paths and remaining gaps.
