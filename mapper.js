function map(arr, func) {
    let r = []
    for (let i = 0; i < arr.length; i++) {
        r.push(func(arr[i], i, arr))
    }
    return r
}

function flatMap(arr, func) {
    let r = []
    for (let i = 0; i < arr.length; i++) {
        let x = func(arr[i], i, arr)
        if (Array.isArray(x)) {
            r.push(...x)
        } else {
            r.push(x)
        }
    }
    return r
}