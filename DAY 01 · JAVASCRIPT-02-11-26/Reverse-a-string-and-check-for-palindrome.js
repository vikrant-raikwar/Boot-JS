let text = "Hello"
let reverse = []
console.log(text.length);

for (let i = text.length-1;i >= 0;i--){
    reverse.push(text[i])
    console.log(text[i]);
    
}
console.log(reverse.join(''));
