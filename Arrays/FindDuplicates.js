//6. Find Duplicates
//Return all values that occur more than once.

let array = [1, 2, 2, 3, 4, 4, 5] 
let duplicates = []

for(let i = 0; i < array.length; i++){
    let temp = array[i] //tempArray is not a copy. Both variables point to the same array.
    let tempArray = array // also modifies array itself. That makes your outer loop unreliable.
    tempArray.splice(i,1)

    for (let j = 0; j < tempArray.length; j++) {

        if (tempArray[j] == temp){
            duplicates.push(array[j])
        }
    }

}

console.log(duplicates);
