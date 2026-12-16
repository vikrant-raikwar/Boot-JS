// const isAnagram = (letter1,letter2) => {
//     if(letter1.length != letter2.length) return false
//     const map = {}
//     for(let i = 0; i < letter1.length; i++){
//         let alpha = letter1[i]
//         if (!map[alpha]){
//             map[alpha] = 1 
//         }else{
//             map[alpha]++
//         }
//     }
//     for(let i = 0; i < letter2.length; i++){
//         let alpha = letter2[i]
//         if(map[alpha] == undefined){
//             return false
//         }
//         if(map[alpha]<1){
//             return false
//         }
//             map[alpha]--
//     }
//     return true
// } 


const isAnagram = (word1,word2)=>{
    if(word1.length != word2.length) return false
    const map = {}
    for(let i = 0; i < word1.length; i++){
        let letter = word1[i]
        if(!map[letter]){
            map[letter] = 1
        }else{
            map[letter]++
        }
    }
    console.log(map);

    for(let i = 0; i < word2.length; i++){
        let letter = word2[i]
        if(map[letter] == undefined){
            return false
        }
        if(map[letter]<1){
            return false
        }
        map[letter]--
    }
    console.log(map);
    
    
} 


























console.log(isAnagram("anagram","nagaram"));
