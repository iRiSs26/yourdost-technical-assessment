# DSA Problem - Second Largest Unique Number

## Problem
Given an array of integers, return the second largest unique number in the array. If it doesn't exist, return -1.

## Solution Approach
- **Time Complexity**: O(n) - Single pass through the array
- **Space Complexity**: O(1) - Only using two variables
- **Algorithm**: Track largest and second largest in one iteration, skip duplicates

## How to Run
```bash
javac SecondLargest.java
java SecondLargest
```

## Test Cases
- `[3, 5, 2, 5, 6, 6, 1]` → `5`
- `[7, 7, 7]` → `-1`
- `[1, 2]` → `1`
- `[5]` → `-1`