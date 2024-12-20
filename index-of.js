function indexOf(arr , val , i) {
    if (i == undefined) {
        i = 0
    }
    for (let j=i ; j <= arr.length-1 ; j++) {
        if (arr[j] === val) {
            return j
        }
    }
    return -1
}
let t = "t"
function lastIndexOf(arr , val , i) {
    
    if (i == undefined) {
        i = 0
    }
    for (let j=arr.length-1 ; j >= i  ; j--) {
        if (arr[j] === val) {
            return j
        }
    }
    return -1
}

function includes(arr , val , i) {
    if (i == undefined) {
        i = 0
    }
    for (let j=arr.length-1 ; j >= i  ; j--) {
        if (arr[j] === val) {
            return true
        }
    }
    return false
}

console.log(lastIndexOf([0, 0, t, t], t,3));