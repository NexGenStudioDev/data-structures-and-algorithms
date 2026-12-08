# Repository restructuring audit

The baseline is the working tree at the start of the restructuring. It includes the existing local move of the multidimensional arrays folder from 04 to 05. The audit matched all 32 files at their destination against the Git index before applying further changes.

## Repository summary

| Metric | Before | After |
|---|---:|---:|
| Numbered chapters | 30 | 36 |
| Topic folders immediately under numbered chapters | 127 | 355 |
| Nested algorithm, problem, and topic folders, excluding support folders | 82 | 136 |
| Standalone implementation and example files | 209 | 209 |
| Local visual assets | 213 | 213 |
| Practice entries per personal tracker | 300 | 304 |
| Abhishek tracker rows with both local question and solution links | 48 | 53 |
| Unresolved repository-local Markdown links or anchors | 9 | 0 |

The folder counts use directories containing at least one versioned or pending file. Nested counts exclude conventional support names such as code, images, docs, and solution. The implementation count includes the existing empty Contains Duplicate II source file. Completion in the tracker records the presence of local material.

## Curriculum changes

The [Zero to Master curriculum](./Curriculum.md) indexes all 366 topic rows from the brief under 31 learning phases. It includes prerequisites and P0–P3 priorities. A row can point to related material and still list specific gaps. There are 192 rows with links to existing material and 254 with at least one planned location. These counts overlap.

The original chapter numbers are intact. Chapters 31–36 introduce dedicated locations for divide and conquer, intervals and sweep line, advanced problem-solving techniques, randomized and probabilistic algorithms, computational geometry, and game theory and computational complexity. The expansion uses 277 new `.gitkeep` topic markers. Sixteen navigation files point to existing lessons for the two-pointer and sliding-window variants, and their shared source lessons stay in place.

Examples of planned topics include sentinel and continuous binary search, specialized sorting and selection, greedy proof techniques and Huffman coding, tree decomposition and balanced trees, suffix structures, graph flow and matching, advanced dynamic programming, number theory, computational geometry, and game theory. The linked planned rows provide the detailed inventory. Merge sort stays under Sorting, rolling hash stays with String Matching, and monotonic queues stay under Queues with references from Sliding Window. Closest-pair work has one planned location in Computational Geometry and is linked from Divide and Conquer.

## Migration map

The nine new directory moves cover 51 existing files, including tracking metadata. Existing filenames inside the moved directories are preserved.

| Source before this task | Canonical destination | Reason |
|---|---|---|
| Chapter 06 / LeetCode / Longest Common Prefix | [Chapter 07 / LeetCode / Longest Common Prefix](../Ch-07-Strings/LeetCode/Longest%20Common%20Prefix) | String comparison |
| Chapter 06 / LeetCode / Stone Game | [Chapter 36 / Game Theory / LeetCode / Stone Game](../Ch-36-Game-Theory-and-Computational-Complexity/01-Game-Theory/LeetCode/Stone%20Game) | The existing walkthrough uses index parity |
| Chapter 07 / LeetCode / Counter | [Chapter 03 / JavaScript Practice / Counter](../Ch-03-Basic-Programming-Questions/02-JavaScript-Practice/Counter) | Functions and closures |
| Chapter 07 / Star-Pattern | [Chapter 03 / Star Patterns](../Ch-03-Basic-Programming-Questions/01-Star-Patterns) | Nested loops and boundary checks |
| Chapter 12 / LeetCode Questions / Reorder List | [Chapter 11 / Singly Linked List / LeetCode / Reorder List](../Ch-11-Linked-Lists/02-Singly-Linked-List/LeetCode/Reorder%20List) | The problem operates on a linked list, with both stack and recursive approaches preserved |
| Chapter 12 / LeetCode Questions / Implement Queue using Stacks | [Chapter 13 / Standard Queue / LeetCode / Implement Queue using Stacks](../Ch-13-Queues/01-Standard-Queue/LeetCode/Implement%20Queue%20using%20Stacks) | Queue design |
| Chapter 16 / leetcode / Subsets | [Chapter 17 / LeetCode Problems / Subsets](../Ch-17-Backtracking/05-LeetCode-Problems/Subsets) | Backtracking, with a recursion cross-reference |
| Chapter 26 / 08-LeetCode-Problems | [Chapter 26 / 10-LeetCode-Problems](../Ch-26-Dynamic-Programming/10-LeetCode-Problems) | Reserve 08 for Bitmask DP |
| Chapter 28 / 04-LeetCode-Problems | [Chapter 28 / 05-LeetCode-Problems](../Ch-28-Advanced-Data-Structures/05-LeetCode-Problems) | Reserve 04 for Skip Lists and Probabilistic Structures |

The multidimensional arrays material moved during the restructuring and is now in [section 04](../Ch-06-Arrays/04-Multidimensional%20Arrays). The [25-problem matrix roadmap](../Ch-06-Arrays/04-Multidimensional%20Arrays/2D/Practice-Roadmap.md) was recovered from Git history as its own file because the current lesson lacked the section referenced by the old link.

## Tracker reconciliation

- Added four entries backed by existing local question and solution files. These are Counter, Square Star Pattern, Hollow Square Star Pattern, and Find the K-th Character in String Game I. The pattern exercises use repository-local question links.
- Linked the existing Pow(x, n) question and solution in the practice trackers, and linked both Implement Stack using Queues approaches where solution links are displayed.
- Moved the Stone Game row to Chapter 36, recalculated affected totals, and verified all 20 Chapter 09 rows render as tables.
- Both personal trackers retain their original filenames and share the same question list. Akanksha’s personal statuses and solution-link convention are preserved. The audit found no duplicate normalized question targets in either tracker.

## Integrity and remaining work

- SHA-256 verification matched every baseline file to its final destination. Changes to existing file contents were limited to navigation, links, tracker records, and repository directory references. Embedded solution examples, diagrams, standalone source files, and local visual assets were preserved. No tests or workflows were changed.
- The audit checked repository-local paths, heading fragments, practice-table rendering, and the new chapter destinations. Existing third-party links were kept unless a change was verified. The audit did not retest every third-party link or run all existing algorithms.
- The Contains Duplicate II source file and the first Subsets approach document were already empty. The trackers link the existing nonempty walkthroughs for those problems.
- The star-pattern material contains more than one hollow-square teaching example. Their files serve different examples and were preserved. The existing chapter-specific track formats and legacy spellings are retained where renaming would not improve navigation.
- Planned folders reserve locations for future work. They contain no new implementations or fabricated solutions.
- These checks were run against the working tree before publication.
