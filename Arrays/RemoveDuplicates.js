//5. Remove Duplicates
//Return a new array containing only unique values.
//[1, 2, 2, 3, 4, 4, 5]
// [1, 2, 3, 4, 5]

let array = [1, 2, 2, 3, 4, 4, 5]
let newArray = []

for(let i = 0; i<array.length; i++){
    if (!newArray.includes(array[i])){
        newArray.push(array[i])
    }
}

console.log(newArray);
