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

function lastIndexOf(arr , val , i) {
    
    if (i == undefined) {
        i = arr.length -1 
    }
    for (let j=i ; j >= 0  ; j--) {
        if (arr[j] === val) {
            return j
        }
    }
    return -1
}

function includes(arr , val) {
    for (let j=i ; j <= arr.length-1 ; j++) {
        if (arr[j] === val) {
            return true
        }
    }
    return false
}


