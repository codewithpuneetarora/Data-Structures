//Kadane's Algorithm
var maxSubArray = function(nums) {
    // Stores the result (maximum sum found so far)    
    let res = nums[0];
    
    // Maximum sum of subarray ending at current position
    let maxEnding = nums[0];

    for (let i = 1; i < nums.length; i++) {
        
        // Either extend the previous subarray or start 
        // new from current element
        maxEnding = Math.max(maxEnding + nums[i], nums[i]);
        
        // Update result if the new subarray sum is larger
        res = Math.max(res, maxEnding);
    }
    return res;
    
};



    // let maxi = Number.MIN_SAFE_INTEGER; // maximum sum
    // let sum = 0;

    // for (let i = 0; i < nums.length; i++) {
    //     sum += nums[i];

    //     if (sum > maxi) {
    //         maxi = sum;
    //     }

    //     // If sum < 0: discard the sum calculated
    //     if (sum < 0) {
    //         sum = 0;
    //     }
    // }

    // return maxi;