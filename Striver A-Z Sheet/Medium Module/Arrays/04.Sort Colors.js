/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var sortColors = function(nums) {
    let o =0, t=nums.length-1, z=0;
    while(o<=t){
        if(nums[o] === 0){
            // nums[o] = nums[i];
            [nums[z], nums[o]] = [nums[o], nums[z]]
            ++o;
            ++z;
        }
        else if(nums[o] === 1){
            ++o;
        }
        else if(nums[o] === 2){
            [nums[o], nums[t]] = [nums[t], nums[o]]
            t--;
        }
    }
};