let count = 0
function prefillData(){
    console.log('searched..',count++);
}

const returnDebounced = (fn,delay)=>{
    let timer;
    return function(){
        clearInterval(timer)
        let context = this
        timer = setTimeout(() => {
            fn.apply(context,arguments)
        }, delay);
    }
}

let getDebouncedSearch = returnDebounced(prefillData,300)