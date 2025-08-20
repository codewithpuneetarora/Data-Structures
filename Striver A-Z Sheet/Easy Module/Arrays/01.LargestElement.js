// Functional Based code:

function largest(arr) {
  // code here
  let ele = Number.MIN_VALUE;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > ele) {
      ele = arr[i];
    }
  }
  return ele;
}

// Class based code
class Solution {
  largestElement(nums) {
    let ele = Number.MIN_VALUE;
    for (let i = 0; i < nums.length; i++) {
      if (nums[i] > ele) {
        ele = nums[i];
      }
    }
    return ele;
  }
}
