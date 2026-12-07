# Chapter 02 · Greedy from Intuition to Implementation

**Zero to Monster · JavaScript and C++17 · Worked examples and dry runs**

A greedy implementation has three pieces: a rule for the next choice, a feasibility check, and enough state to apply the same rule again. The examples in this chapter turn those pieces into code.

Start with [Chapter 01 · Introduction to Greedy Algorithms](../01-Greedy-Basics/README.md) if you want to review the greedy-choice property or its proof.

## Learning roadmap

| Goal | Start here |
|---|---|
| Turn a statement into a plan | [The implementation checklist](#1-the-implementation-checklist) |
| Select the next item using sorting | [Workshop scheduling](#3-sort-and-scan--workshop-scheduling) |
| Develop the implementation in two languages | [JavaScript](#javascript) and [C++17](#c17) |
| Use a different priority rule | [Fractional budget](#5-sort-by-priority--fractional-budget) |
| Choose from a changing set of candidates | [Minimum merge cost](#6-min-heap--minimum-merge-cost) |
| Check correctness in interviews | [Testing and revision](#7-testing-and-revision) |

## 1. The implementation checklist

1. **Read the objective.** Write down what you return. A count, a selected list, and a total cost need different return values.
2. **Write the feasibility condition.** Check boundary equality, whether input order matters, and whether one choice can be partially taken.
3. **Pick a rule and prove it.** State the sort key, the endpoints to compare, or the heap priority in one sentence.
4. **Keep only the state needed by the next step.** Examples include the last finish time, remaining capacity, and the two smallest current values.
5. **Write the scan or loop.** Separate the feasibility check from the state update. Use the correct order when a choice changes the candidates.
6. **Test against a small exhaustive solver.** Include duplicates, equal priorities, empty inputs when allowed, and cases where a tempting rule fails.

## 2. Match the rule to a data structure

| Pattern | Look for | Typical cost |
|---|---|---|
| Sort and scan | A priority that can be computed before making any choice | `O(n log n)` for comparison sorting plus an `O(n)` scan |
| Sort and use two pointers | Sorted endpoints where a comparison safely advances one pointer | `O(n log n)` including sorting and `O(n)` for the pointer scan |
| Maintain a running boundary | One value summarizes the feasible range after each decision | `O(n)` when each item is processed once with constant work |
| Use a priority queue | The best candidate changes as items are inserted, removed, or combined | `O(n log n)` for `O(n)` pushes and pops on a binary heap |

The data structure makes the rule efficient. Use the proof to decide whether a pointer can safely move, an item can be skipped, or a priority is valid. See [two-pointer techniques](../../Ch-10-Two-Pointers-and-Sliding-Window/README.md) and [priority queue operations](../../Ch-20-Heaps-and-Priority-Queues/02-Priority-Queue-Operations/README.md) for the underlying tools.

## 3. Sort and scan · Workshop scheduling

**Goal:** Return the names of a maximum-size set of workshops that can use one room. Every workshop has equal value. Inputs have integer times with `start < end`. The intervals are half-open, so a start equal to the previous end is allowed. An empty input returns an empty schedule.

| Part | Implementation decision |
|---|---|
| Rule | Process requests by increasing end time. |
| Feasibility | Accept a request when `start >= lastEnd`. |
| State | Track `lastEnd` and the selected names. |
| Initial state | The room is free before any request begins. |
| Return | The selected names in chronological order. |

After accepting a workshop, `lastEnd` is the finish time of the last selected workshop. The accepted schedule is still feasible and can be extended to an optimal schedule. The [exchange argument in Chapter 01](../01-Greedy-Basics/README.md#5-how-to-prove-a-greedy-choice) explains why the finish-time order makes the decision safe.

### JavaScript

```javascript
function selectWorkshops(requests) {
    const ordered = [...requests].sort(
        (a, b) => a.end - b.end || a.start - b.start
    );
    const selected = [];
    let lastEnd = -Infinity;

    for (const request of ordered) {
        if (request.start >= lastEnd) {
            selected.push(request.name);
            lastEnd = request.end;
        }
    }
    return selected;
}

const requests = [
    { name: "A", start: 0, end: 6 },
    { name: "B", start: 1, end: 3 },
    { name: "C", start: 2, end: 5 },
    { name: "D", start: 3, end: 4 },
    { name: "E", start: 4, end: 7 },
    { name: "F", start: 7, end: 8 }
];

console.log(selectWorkshops(requests)); // ["B", "D", "E", "F"]
```

### C++17

```cpp
#include <algorithm>
#include <iostream>
#include <limits>
#include <tuple>
#include <vector>

struct Workshop {
    char name;
    int start;
    int end;
};

std::vector<char> selectWorkshops(std::vector<Workshop> requests) {
    std::sort(requests.begin(), requests.end(), [](const Workshop& a, const Workshop& b) {
        return std::tie(a.end, a.start, a.name) < std::tie(b.end, b.start, b.name);
    });

    std::vector<char> selected;
    int lastEnd = std::numeric_limits<int>::lowest();

    for (const Workshop& request : requests) {
        if (request.start >= lastEnd) {
            selected.push_back(request.name);
            lastEnd = request.end;
        }
    }
    return selected;
}

int main() {
    const std::vector<Workshop> requests = {
        {'A', 0, 6}, {'B', 1, 3}, {'C', 2, 5},
        {'D', 3, 4}, {'E', 4, 7}, {'F', 7, 8}
    };

    for (char name : selectWorkshops(requests)) {
        std::cout << name << ' ';
    }
    std::cout << '\n';  // B D E F
}
```

The JavaScript version sorts a shallow array copy. The C++ version sorts the argument it receives by value. Both keep the caller's input order. Each uses `O(n)` for the copied input and up to `O(n)` for the returned selection. With comparison sorting, the time is `O(n log n)`.

## 4. Trace the scan and check boundaries

```text
Sorted by end:       B     D     C     A     E     F
Decision:          take  take  skip  skip  take  take
Last accepted end:   3     4     4     4     7     8
Selected names:      B    BD    BD    BD   BDE  BDEF
```

| Case | Expected behavior |
|---|---|
| No requests | Return an empty list. |
| `[1, 3)` followed by `[3, 5)` | Both fit because the endpoints may touch. |
| Two nonempty requests with identical times | Select at most one. Either identity can be valid. |
| Times before zero | Both implementations accept valid negative times. |
| Different values for each workshop | The objective changes to total value. The earliest-finish proof no longer applies. |

If a problem says touching intervals overlap, use `start > lastEnd` after the first accepted request and handle the first request separately. If the judge asks for a count, return the length of the selection or keep a counter during the scan. Check which convention the statement uses before copying the condition. [Interval scheduling and its objective](https://www.cs.princeton.edu/~wayne/kleinberg-tardos/pdf/04GreedyAlgorithmsI.pdf#page=12)

## 5. Sort by priority · Fractional budget

You can buy fractions of items with a fixed budget. Each item has a positive weight and a nonnegative value. Your goal is to maximize total value while staying within the budget, which we measure in weight units. For this example, use finite numeric values and a nonnegative capacity.

The rule is to prefer the greatest **value per unit of weight**. If a selection uses some lower-density material while higher-density material remains, exchanging equal weights improves the value or keeps it equal. This reasoning depends on being able to split an item.

```javascript
function maximumFractionalValue(items, capacity) {
    const ordered = items
        .map(({ weight, value }) => ({ weight, density: value / weight }))
        .sort((a, b) => b.density - a.density);
    let remaining = capacity;
    let total = 0;

    for (const item of ordered) {
        if (remaining === 0) break;
        const taken = Math.min(remaining, item.weight);
        total += taken * item.density;
        remaining -= taken;
    }
    return total;
}

const items = [
    { weight: 4, value: 20 },
    { weight: 6, value: 24 },
    { weight: 5, value: 24 }
];

console.log(maximumFractionalValue(items, 8).toFixed(1)); // "39.2"
```

| Step | Weight taken | Remaining capacity | Value gained |
|---|---:|---:|---:|
| First item, density `5` | 4 | 4 | 20 |
| Third item, density `4.8` | 4 | 0 | 19.2 |

The total is `39.2`. Comparison sorting takes `O(n log n)` time, and the data prepared for sorting uses `O(n)` space. Floating-point values can have small rounding errors. Round at the output boundary when a judge specifies a precision, and compare numeric test results with a tolerance. If items must stay whole, revisit the [0/1 knapsack counterexample](../01-Greedy-Basics/README.md#6-when-greedy-fails).

## 6. Min heap · Minimum merge cost

Suppose several sorted data files have sizes `[5, 2, 4, 7]`. Merging files of sizes `a` and `b` costs `a + b` and creates a file of that combined size. Repeat until one file remains. The choice rule is to merge the two smallest **current** files.

| Step | Files merged | Cost added | Current sizes |
|---|---|---:|---|
| 1 | `2 + 4` | 6 | `[5, 6, 7]` |
| 2 | `5 + 6` | 11 | `[7, 11]` |
| 3 | `7 + 11` | 18 | `[18]` |

The total is `35`. A merge tree lets you see why. Each file's size contributes once for every merge on its path to the root. In an optimal tree, two smallest files can be placed as sibling leaves at maximum depth. Exchanging a smaller file at a shallower depth with a larger file at the deeper depth cannot raise the total cost. Merge those siblings into one file and repeat on the smaller problem. This is the same tree-cost argument used for Huffman coding. [Cornell’s greedy lecture notes and Huffman reading](https://www.cs.cornell.edu/courses/cs4820/2024sp/lectures/)

The code reuses the handbook’s [JavaScript min heap](../../Ch-20-Heaps-and-Priority-Queues/01-Heap-Representation-and-Heapify/code/index.js). Save and run the example with Node.js from this lesson's folder so the relative import resolves. Assume nonnegative integer file sizes and totals that fit in JavaScript's safe integer range.

```javascript
const MinHeap = require("../../Ch-20-Heaps-and-Priority-Queues/01-Heap-Representation-and-Heapify/code/index.js");

function minimumMergeCost(sizes) {
    const queue = new MinHeap(sizes);
    let total = 0;

    while (queue.size > 1) {
        const merged = queue.pop() + queue.pop();
        total += merged;
        queue.push(merged);
    }
    return total;
}

console.log(minimumMergeCost([5, 2, 4, 7])); // 35
```

A min heap is useful because each merged size becomes a new candidate. There are `n - 1` merges when `n >= 1`. The two removals and insertion for each merge take `O(log n)` time, giving `O(n log n)` overall and `O(n)` space. Empty or singleton input costs `0`.

## 7. Testing and revision

| Check | Try this |
|---|---|
| Output contract | Confirm whether the answer is a count, a list, or a cost. |
| Feasibility | Try touching workshops, one input item, and exhausted capacity. |
| Ties | Try two workshops ending together, equal densities, or duplicate heap values. |
| Mutation | Compare the caller's input before and after running the code. |
| Optimality | Enumerate all feasible subsets for a few tiny schedules and compare their best size with your result. |
| Objective changes | Give overlapping workshops different values and check why the original proof no longer applies. |

### Explain it in an interview

> I sort the workshops by finish time. An earlier finish leaves at least as much time for later workshops, so I can exchange it for the first workshop in an optimal schedule. I keep the finish of the last workshop I picked, and accept each next candidate if it starts at or after that time. The sort takes `O(n log n)` and the scan takes `O(n)`.

For another problem, use the same explanation structure. Name the objective, give the choice rule, justify why it is safe, then state what you store and what each operation costs.

[Back to Chapter 25](../README.md)
