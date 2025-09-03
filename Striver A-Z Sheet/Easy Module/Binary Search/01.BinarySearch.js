/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var search = function(nums, target) {
    let start = 0, end = nums.length-1, mid = Math.floor((start + end)/2);
    while(start <= end){
        console.log(mid);
        if(nums[mid] === target) return mid;
        else if(nums[mid] < target) {
            start = mid+1;
        }else {
            end = mid -1;
        }

        mid = Math.floor((start + end)/2);
    }
    return -1;
};