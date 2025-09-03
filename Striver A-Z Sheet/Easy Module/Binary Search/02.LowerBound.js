/**
 * @param {number[]} arr
 * @param {number} target
 * @returns {number}
 */

class Solution {
    lowerBound(arr, target) {
        // code here
        let start =0, end = arr.length -1 , mid = Math.floor((start+end)/2);
        let min_index = Number.MAX_VALUE;
        while(start <= end){
            if(arr[mid] < target){
                start = mid+1;
            }else{
                let diff = arr[mid] - target;
                if(diff >= 0){
                    if(min_index > mid)
                        min_index = mid;
                }
                end = mid -1;
            }
            mid = Math.floor((start+end)/2)
        }
        
        return (min_index !== Number.MAX_VALUE)? min_index : arr.length;
    }
}

// Approach 2

/**
 * @param {number[]} arr
 * @param {number} target
 * @returns {number}
 */

class Solution {
    lowerBound(arr, target) {
        // code here
        let start =0, end = arr.length-1;
        while(start <= end){
            let mid = Math.floor((start+end)/2);
            if(arr[mid] >= target)
                end = mid-1;
            else
                start = mid+1;
        }
        return start;
    }
}