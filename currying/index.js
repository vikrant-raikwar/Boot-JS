function add(a){
    return function (b){
        return function (c){
            console.log(a + b + c);
        }
    }
}

let fn1 = add(10)
let fn2 = fn1(20)




fn2(30)
