var removeDuplicates = function(nums) {
    let ele = nums[0];
    let k = 1;
    for( let i=1;i<nums.length;i++){
        if(ele == nums[i])
          continue;
        else{
            nums[k] = nums[i];
            ele = nums[i];
            ++k;
        }
    }

    return k;
};