# Chapter 01 · Introduction to Greedy Algorithms

**Zero to Monster · DSA foundations · Exams and interviews**

A greedy algorithm builds an answer one decision at a time. At each step it chooses the best **feasible** option according to a rule, then continues from the new state. The hard part is choosing a rule you can prove will still lead to an optimal answer.

You need basic arrays, loops, and comparisons. If sorting is new to you, see [Chapter 09 · Sorting Algorithms](../../Ch-09-Sorting-Algorithms/README.md).

## Learning roadmap

| Goal | Start here |
|---|---|
| Understand the idea | [What is a greedy algorithm?](#1-what-is-a-greedy-algorithm) |
| Understand why it helps | [Why use greedy?](#2-why-use-greedy) |
| Follow a decision by hand | [Worked example](#3-worked-example--scheduling-workshops) |
| Learn to justify a choice | [The two properties](#4-the-two-properties) and [proof techniques](#5-how-to-prove-a-greedy-choice) |
| Recognize when it fails | [Counterexamples](#6-when-greedy-fails) |
| Move from notes to code | [Chapter 02 · Greedy Implementation](../02-Greedy-Implementation/README.md) |

## 1. What is a greedy algorithm?

Imagine you have one room and several workshop requests. You want to accept as many as possible, and two workshops cannot occupy the room at the same time. After choosing one request, you keep it and decide which remaining request can come after it.

The **objective** is to maximize the number of accepted workshops. The **constraint** is that accepted workshops cannot overlap. A **greedy rule** gives the next choice. One candidate rule is to select the compatible workshop that finishes earliest.

| Term | Meaning in this example |
|---|---|
| Feasible choice | A workshop can start when the room is free. |
| Local choice | Among the feasible workshops, choose one that finishes earliest. |
| State | The room's next free time and the workshops selected so far. |
| Global optimum | The largest possible number of compatible workshops across the entire input. |

**Local** describes one decision. **Global** describes the completed answer. The rule can look at the complete input before making its first choice. Sorting does exactly that.

## 2. Why use greedy?

For `n` requests, an exhaustive solution can examine all `2^n` subsets. This makes a useful reference for tiny inputs, where you can compare each candidate rule with the true optimum.

A proven greedy rule can skip the search over alternative decisions. In workshop scheduling, one sort plus one scan replaces the enumeration of subsets. The result takes `O(n log n)` time with comparison sorting. If the requests already come in the required order, the selection scan takes `O(n)` time.

The cost depends on how the next choice is found. Some problems need two pointers, others need a priority queue, and some need a single running value. Count the sorting, scanning, or heap operations that your particular algorithm performs.

## 3. Worked example · Scheduling workshops

Every request counts as one. All start and end times are known. In this lesson, interval `[start, end)` includes its start and excludes its end, so a workshop ending at time `3` can be followed by one starting at `3`.

| Workshop | Start | End |
|---|---:|---:|
| A | 0 | 6 |
| B | 1 | 3 |
| C | 2 | 5 |
| D | 3 | 4 |
| E | 4 | 7 |
| F | 7 | 8 |

Sort by finish time and scan in that order.

| Candidate | Room free before | Decision | Room free after |
|---|---:|---|---:|
| B `[1, 3)` | Any time | Accept B | 3 |
| D `[3, 4)` | 3 | Accept D | 4 |
| C `[2, 5)` | 4 | Skip C, which starts at 2 | 4 |
| A `[0, 6)` | 4 | Skip A, which starts at 0 | 4 |
| E `[4, 7)` | 4 | Accept E | 7 |
| F `[7, 8)` | 7 | Accept F | 8 |

The schedule is `B, D, E, F`. Choosing the earliest start would take `A`, after which only `F` fits. The next section explains why the finish-time rule is optimal for every valid input under this objective. [Princeton’s interval scheduling lecture](https://www.cs.princeton.edu/~wayne/kleinberg-tardos/pdf/04GreedyAlgorithmsI.pdf#page=12)

## 4. The two properties

### Greedy-choice property

At least one optimal answer can include the greedy choice. For scheduling, an optimal schedule can start with a compatible workshop that finishes earliest. Different optimal schedules may choose different workshops, especially when finish times tie.

### Optimal substructure

Once a choice is fixed, the best completion is an optimal answer to the remaining subproblem. After choosing a workshop ending at `t`, the smaller problem asks for the greatest number of workshops among the requests starting at or after `t`.

Optimal substructure also appears in [dynamic programming](../../Ch-26-Dynamic-Programming/README.md). A greedy approach additionally needs a reason to commit to one choice. For example, a minimum-coin solution can be assembled from smaller optimal coin-change solutions even when taking the largest coin first fails.

## 5. How to prove a greedy choice

### Exchange argument

Start with an optimal answer. Show that you can substitute the greedy choice while preserving both feasibility and objective value.

1. Let `g` be the earliest-finishing workshop and `o` the first workshop in an optimal schedule.
2. The end of `g` is at or before the end of `o`.
3. Replace `o` with `g`. Every later workshop starts at or after the end of `o`, so it also starts at or after the end of `g`. The schedule keeps the same number of workshops.
4. The new optimal schedule starts with `g`. Apply the same reasoning to the remaining compatible requests.

That proves the choice is safe at each step. The empty set of remaining requests ends the process. [Princeton’s exchange proof for interval scheduling](https://www.cs.princeton.edu/~wayne/kleinberg-tardos/pdf/04GreedyAlgorithmsI.pdf#page=13)

### Staying ahead

Compare the greedy answer and any feasible answer after the same number of choices. In scheduling, compare the finish time of the `k`-th accepted request. The greedy finish time is at most the other schedule's finish time. If the other schedule can accept one more workshop, that workshop is also available after the greedy finish time. This shows why the greedy schedule cannot run out of choices earlier. [Cornell’s notes on greedy stays ahead](https://www.cs.cornell.edu/courses/cs4820/2024sp/lectures/)

### Invariant

An invariant is a condition maintained through each step. In a greedy proof, a useful invariant is that the decisions made so far can still be extended to an optimal answer. The exchange step above preserves exactly that condition. In code, you can also keep a simpler state invariant, such as “the selected workshops are pairwise compatible.”

## 6. When greedy fails

### The best-looking next move can block a better answer

| Problem variation | Tempting rule | Counterexample |
|---|---|---|
| Minimum coins, using denominations `1, 3, 4` | Take the largest coin that fits. | For amount `6`, the rule takes `4 + 1 + 1`. The optimum is `3 + 3`. |
| Maximum number of workshops | Choose the shortest compatible workshop. | For `[0, 4), [3, 5), [4, 8)`, the shortest workshop blocks both others. The outer workshops fit together. |
| Maximum total value of workshops | Choose the earliest finish time. | If `[0, 2)` is worth `1` and `[0, 3)` is worth `10`, the earlier finish takes the lower value. |
| 0/1 knapsack, capacity `50` | Sort whole items by value per unit weight. | For items `(weight, value) = (10, 60), (20, 100), (30, 120)`, the first two total `160`. The last two fit exactly and total `220`. |

Fractional knapsack has a different rule of feasibility. Items can be split, which lets you exchange equal amounts of weight and prefer the higher value per unit. With the same example, take the first two items and `20/30` of the third for a value of `240`. [See the fractional implementation](../02-Greedy-Implementation/README.md#5-sort-by-priority--fractional-budget).

## 7. Choose the right technique

| Situation | Useful technique |
|---|---|
| Tiny input, or you need an oracle for tests | Enumerate valid answers and compare their scores. |
| You can exchange your choice into an optimal answer | Try a greedy rule and write the exchange proof. |
| A decision changes what you can afford later and all choices may matter | Consider dynamic programming if the state space is manageable. |
| You must generate every valid arrangement | Use backtracking or other exhaustive methods, with pruning where justified. |

### Interview checklist

1. State what you must maximize, minimize, or prove possible.
2. Define feasibility, including boundaries and ties.
3. Say which candidate you choose and what state changes.
4. Try to break the rule on a small input.
5. Show why you can keep making that choice and still finish optimally.
6. Count the actual operations to give time and space complexity.

### Test yourself

1. In workshop scheduling, what is the difference between the finish time of the next workshop and the number of workshops in the answer?
2. With the finish-time rule, can choosing either of two compatible workshops with the same finish time change the maximum possible count?
3. Why does a four-unit coin fail as the first choice for amount six when the denominations are `1, 3, 4`?

<details>
<summary>Check your answers</summary>

1. Finish time is the rule for one move. The number of workshops is the objective for the entire schedule.
2. Either choice leaves the room free at the same time. Under the equal-value and nonempty-interval assumptions, the remaining requests that fit afterward are the same.
3. It leaves two units to make with one-unit coins. Two three-unit coins make six with fewer coins.

</details>

Next, [turn the greedy rule into code](../02-Greedy-Implementation/README.md).
