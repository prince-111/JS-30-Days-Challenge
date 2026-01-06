// 2635. Apply Transform Over Each Element in Array

/**
 * @param {number[]} arr
 * @param {Function} fn
 * @return {number[]}
 */
var map = function (arr, fn) {
  let transformArray = [];

  for (let i = 0; i < arr.length; i++) {
    transformArray[i] = fn(arr[i], i);
  }
  return transformArray;
};



/**
 * @param {number[]} arr
 * @param {Function} fn
 * @return {number[]}
 */
var map = function(arr, fn) {
    return arr.map((element, index)=> fn(element, index));
};