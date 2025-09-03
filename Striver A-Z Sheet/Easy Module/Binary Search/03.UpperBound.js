/**
 * @param {number[]} arr
 * @param {number} target
 * @returns {number}
 */

class Solution {
    upperBound(arr, target) {
        // code here
        let start = 0, end= arr.length-1;
        while(start <= end){
            let mid = Math.floor((start+end)/2);
            if(arr[mid] <= target){
                start = mid+1;
            }else {
                end = mid-1;
            }
        }
        return start;
    }
}