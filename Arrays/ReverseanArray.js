//4. Reverse an Array
//Reverse an array without using.reverse().

const nums = [10, 5, 30, 8, 20];
let reversed = []

for (let i = nums.length - 1; i >= 0; i--){
    reversed.push(nums[i])
    console.log(nums[i]);
    
}
console.log(reversed);
