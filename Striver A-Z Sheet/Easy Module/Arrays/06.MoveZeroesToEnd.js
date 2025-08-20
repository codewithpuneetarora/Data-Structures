var moveZeroes = function(nums) {
    let j = 0;
    for(let i=0;i<nums.length;i++){
        if(nums[i] == 0){
            j = i;
            break;
        }else {
            j = -1
        }
    }
    if( j== -1) return;
    
    let i=j+1;
    while(i<nums.length){
       if(nums[i] != 0){
        let temp = nums[i];
        nums[i] = nums[j];
        nums[j] = temp;
        ++j; 
       }
       ++i;
    }
};