class Solution {
    // Function to find the leaders in the array.
    reverseArray(nums, s, e) {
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
    
    leaders(a) {
        // code here
        let currMax = Number.MIN_VALUE;
        let answer = [];
        for(let i=a.length-1;i>=0;i--){
            if(a[i] >= currMax){
                answer.push(a[i])
                currMax = a[i];
            }
        }
        this.reverseArray(answer,0,answer.length-1);
        return answer;
    }
}