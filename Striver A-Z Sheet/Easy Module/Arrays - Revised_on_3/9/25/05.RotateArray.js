// var rotate = function(nums, k) {
// while(k>0){
// let i=1; ele = nums[nums.length-1], curr = nums[0], temp =0;
// for(;i < nums.length;){
// temp = nums[i];
// nums[i] = curr;
// curr = temp;
// ++i;
// }
// nums[0] = ele;
// k--;
// }

var reverseArray = function(nums, s, e) {
    if (s >= e || s < 0 || e >= nums.length)
        return;
    while (s < e) {
        let temp = nums[s];
        nums[s] = nums[e];
        nums[e] = temp;
        s++;
        e--;
    }
}

var rotate = function(nums, k) {
    let n = nums.length;
    k = k % n; // Handle k > n

    if (k === 0) return; // No rotation needed

    reverseArray(nums, 0, n - 1);     // Reverse the whole array
    reverseArray(nums, 0, k - 1);     // Reverse first k elements
    reverseArray(nums, k, n - 1);     // Reverse the rest
};