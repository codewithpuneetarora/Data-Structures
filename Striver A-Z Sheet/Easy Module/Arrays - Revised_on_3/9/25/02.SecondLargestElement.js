class Solution {
    getSecondLargest(arr) {
        // code here
        let max = -1, sec_max = -1;
        for(let i=0; i<arr.length ; i++){
            if(arr[i] > max){
                sec_max = max;
                max = arr[i];
            }else{
                if(arr[i] > sec_max && arr[i]<max){
                    sec_max = arr[i];
                }
            }
        }
        return sec_max;
    }
}