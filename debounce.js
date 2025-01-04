function debounce(func, wait) {
    let timeout
    return (...args) => {
        clearTimeout(timeout)
        timeout = setTimeout(() => {
            func(...args)
        }, wait)
    }
}

function opDebounce(func, wait, options = {}) {
    let timeout;       
    let called = false; 

    return (...args) => {
        const callNow = options.leading && !called;

        if (callNow) {
            func(...args); 
            called = true;  
        }

        clearTimeout(timeout);
        timeout = setTimeout(() => {
            if (!options.leading) {
                func(...args);
            }
            called = false;  
        }, wait);
    };
}                          
