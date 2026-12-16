//2. Find Minimum
//Return the smallest number in an array without using Math.min().

const nums = [10, 5, 30, 8, 20];

let min = nums[0]

for(let i = 0; i < nums.length; i++ ){
    if(min > nums[i]){
        min = nums[i]
    }
}
console.log(min);
