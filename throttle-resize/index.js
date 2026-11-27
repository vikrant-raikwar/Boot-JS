let count = 0;

const throttleResize = (fn, delay) => {
    let flag = true;
    return function () {
        let context = this;
        if (flag) {
            fn.apply(context, arguments)
            flag = false
            setTimeout(() => {
                flag = true
            }, delay)
        }
    }
}

window.addEventListener('resize', throttleResize(resized, 300))
function resized(e){
    console.log('resized...',e,count++);   
}


