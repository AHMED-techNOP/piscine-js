 function throttle(func, delai) {
    let wait = false
    return  (...arg) => {
        if (wait) {
            return
        }
            func(...arg)
            wait = true
            setTimeout(() => {
                wait = false
            }, delai);
        
    }
}

export function opThrottle(func, delai, option = {}) {
    let wait = false
    return (...args) => {
        if (wait) {
            return
        }
        wait = true
        if (option.leading) {
            func(...args)
            option.leading = false
        }
        setTimeout(() => {
            func(...args)
            wait = false
        }, delai);
    }
}



// const myFunction = throttle((x) => {console.log(x)}, 2000)

 

// myFunction("hello2");

// myFunction("hello3");

// myFunction("hello4");

// myFunction("hello5");

// myFunction("hello2");

// myFunction("hello3");

// myFunction("hello4");

// myFunction("hello5");

// myFunction("hello2");

// myFunction("hello3");

// myFunction("hello4");

// myFunction("hello5");

// myFunction("hello2");

// myFunction("hello3");

// myFunction("hello4");

// myFunction("hello5");


