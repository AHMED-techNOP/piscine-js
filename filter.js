function filter(arr, func) {
    let r = []
    for (let i = 0; i < arr.length; i++) {
        if (func(arr[i],i,arr)) {
            r.push(arr[i])
        }   
    }
    return r
}

function reject(arr, func) {
    let r = []
    for (let i = 0; i < arr.length; i++) {
        if (!func(arr[i],i,arr)) {
            r.push(arr[i])
        }   
    }
    return r
}
function partition(arr, func) {
  
    let f = []
    let rej = []
    for (let i = 0; i < arr.length; i++) {
        if (!func(arr[i],i,arr)) {
            rej.push(arr[i])
        }   
        if (func(arr[i],i,arr)) {
            f.push(arr[i])
        } 
    }
   
    return [f,rej]
}