var findMaxConsecutiveOnes = function(nums) {
    let max_count = 0, current_count = 0;
    for( let i=0;i<nums.length;i++){
        if(nums[i] == 1){
            let new_count = current_count +1;
            current_count = new_count;
            if(new_count > max_count){
                max_count = new_count;
            }
        }else{
            current_count = 0;
        }
    }
    return max_count;
};