//Given an array of numbers, return the largest number without using Math.max().

const nums = [10, 5, 30, 8, 20];
// 30

let max = nums[0];  // max = 0 fails if the array contains only negative numbers

for(let i = 0; i < nums.length; i++){

    if(max < nums[i]){
        max = nums[i]
    }
}

console.log(max);
