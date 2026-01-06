# Array Map Implementation

## Problem Statement

Given an integer array `arr` and a mapping function `fn`, return a new array with a transformation applied to each element.

The returned array should be created such that `returnedArray[i] = fn(arr[i], i)`.

**Please solve it without the built-in `Array.map()` method.**

---

## Examples

### Example 1

**Input:**
```javascript
arr = [1,2,3]
fn = function plusone(n) { return n + 1; }
```

**Output:**
```
[2,3,4]
```

**Explanation:**
```javascript
const newArray = map(arr, plusone); // [2,3,4]
```
The function increases each value in the array by one.

### Example 2

**Input:**
```javascript
arr = [1,2,3]
fn = function plusI(n, i) { return n + i; }
```

**Output:**
```
[1,3,5]
```

**Explanation:** The function increases each value by the index it resides in.

### Example 3

**Input:**
```javascript
arr = [10,20,30]
fn = function constant() { return 42; }
```

**Output:**
```
[42,42,42]
```

**Explanation:** The function always returns 42.

---

## Constraints

- `0 <= arr.length <= 1000`
- `-10^9 <= arr[i] <= 10^9`
- `fn` returns an integer.

---

## Why Restrict `Array.map()`?

As a problem setter, why do you think `Array.map()` was restricted? I can think of three reasons:

1. **Encourage Creative Thinking:** To apply alternatives to the built-in `Array.map()` method and encourage developers to think creatively and come up with alternative solutions using loops, functions, or recursion.

2. **Performance Considerations:** Using `Array.map()` may not always be the most efficient solution, especially for large arrays. Other techniques like loops or recursion may be more performant. It's good to know and be comfortable with different approaches to solve array manipulation problems.

3. **Learning Challenge:** Finally, it could have gotten too easy with `Array.map()` 😉

---

## Solutions

### 1. Using a For Loop with Operational Container

We can loop through each element of the input array and apply the map function to each element. We then store the transformed values in a new array.

```javascript
var map = function(arr, fn) {
  const transformedArr = [];
  for (let i = 0; i < arr.length; i++) {
    transformedArr[i] = fn(arr[i], i);
  }
  return transformedArr;
};
```

**Time Complexity:** O(n)  
**Space Complexity:** O(n)

---

### 1.1. Using a For Loop Without Container (In-Memory Transformations)

```javascript
var map = function(arr, fn) {
    for (let i = 0; i < arr.length; ++i) {
        arr[i] = fn(arr[i], i);
    }
    return arr;
};
```

**Time Complexity:** O(n)  
**Space Complexity:** O(1)

> ⚠️ **Warning:** This is a bad practice as it alters the given data and can result in unexpected problems where the programmer was not expecting that as a side-effect.

**Real-World Example:**

Imagine you have an array of data known as `personsAge`. You need to check if a person is 18+ or not, and if yes, mark it as 1, if not then 0.

If we implement this method to that real-world question, we are going to lose the most important data—the person's age. Instead of the person's age, that column will now have 1 and 0.

Now say the app is scaled to many countries and one of the countries has +21 as the adult benchmark. Should the firm again ask for their age? Should the developers have used a different method? Then it would have been a smooth process.

> **"THAT'S WHY NEVER MESS WITH PASSED DATA."**

> **Note:** The built-in `Array.map()` does not modify the original array.

---

### 2. Using the `forEach` Method

We can use the `forEach` method to iterate through each element of the input array and apply the map function to each element. We then store the transformed values in a new array.

```javascript
var map = function(arr, fn) {
  const transformedArr = [];
  arr.forEach((element, index) => {
    transformedArr[index] = fn(element, index);
  });
  return transformedArr;
};
```

**Time Complexity:** O(n)  
**Space Complexity:** O(n)

---

### 3. Using the `reduce` Method

We can use the `reduce` method to iterate through each element of the input array and apply the map function to each element. We then accumulate the transformed values in a new array.

```javascript
var map = function(arr, fn) {
  return arr.reduce((transformedArr, element, index) => {
    transformedArr[index] = fn(element, index);
    return transformedArr;
  }, []);
};
```

**Time Complexity:** O(n)  
**Space Complexity:** O(n)

---

### 4. Using the `for...of` Loop

We can use the `for...of` loop to iterate through each element of the input array and apply the map function to each element. We then store the transformed values in a new array.

```javascript
var map = function(arr, fn) {
  const transformedArr = [];
  let index = 0;
  for (const element of arr) {
    transformedArr[index] = fn(element, index);
    index++;
  }
  return transformedArr;
};
```

**Time Complexity:** O(n)  
**Space Complexity:** O(n)
