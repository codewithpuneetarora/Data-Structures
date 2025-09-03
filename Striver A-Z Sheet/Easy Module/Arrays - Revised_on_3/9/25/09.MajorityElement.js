//Moore's voting algorithm
var majorityElement = function(nums) {
    var count = 0, candidate = -1;

    // Finding majority candidate
    for (var index = 0; index < nums.length; index++) {
      if (count == 0) {
        candidate = nums[index];
        count = 1;
      }
      else {
        if (nums[index] == candidate)
          count++;
        else
          count--;
      }
    }
    return candidate;
};