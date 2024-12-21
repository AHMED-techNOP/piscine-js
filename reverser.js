function reverse(arr) {
    let r = []
    if (Array.isArray(arr)) {
    for (let i = arr.length -1; i >= 0; i--) {
        r.push(arr[i])    
    }
    return r
    }
    if (typeof arr === 'string') {
        let s = ""
        for (let i = arr.length -1; i >= 0; i--) {
            s += arr[i]   
        }
        return s
        }
    
}
let st = ""
        for (let i = arr.length -1; i >= 0; i--) {
            st += arr[i]   
        }