function throttle(func, delai) {
    let wait = false
    return  (...arg) => {
        if (!wait) {
            func(...arg)
            wait = true
            setTimeout(() => {
                wait = false
            }, delai);
        }
    }
}
function opThrottle(func, delai, option = {}) {
    let wait = false
    return (...args) => {
        if (wait) {
            return
        }
        wait = true
        if (option.leading) {
            func(...args)
        }
        setTimeout(() => {
            if (!option.leading) {
                func(...args)
            }
            wait = false
        }, delai);
    }
}