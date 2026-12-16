//3. Find Second Largest
//Return the second - largest unique number in an array.

const nums = [10, 5, 30, 8, 20,29];

// let secondLargest = nums[0]
// let largest = nums[0];

// for(let i = 0; i < nums.length; i++){
//     if(largest < nums[i]){
//         largest = nums[i]
//     }
// }
// console.log(largest);


// for(let i = 0; i<nums.length;i++){
//     if(nums[i] < largest && nums[i] > secondLargest){
//         secondLargest = nums[i]
//     }
// }

// console.log(secondLargest);


//BETTER SOLUTION

let largest = -Infinity
let secondLargest = -Infinity

for(let i = 0; i < nums.length; i++){
    if(nums[i] > largest){
        secondLargest = largest; console.log('if:',largest);
        largest = nums[i]; console.log('if:', nums[i]);
    }else if(nums[i] > secondLargest && nums[i] < largest){
        secondLargest = nums[i]; console.log('else if:', nums[i]);
    }
}

console.log('secondLargest:',secondLargest);
