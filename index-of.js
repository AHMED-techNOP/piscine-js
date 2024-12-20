function indexOf(arr , val , i) {
    for (j=i ; j <= arr.length-1 ; j++) {
        if (arr[j] === val) {
            return j
        }
    }
    return -1
}

function lastIndexOf(arr , val , i) {
    for (j=arr.length-1 ; j > i  ; j--) {
        if (arr[j] === val) {
            return j
        }
    }
    return -1
}

function includes(arr , val , i) {
    for (j=arr.length-1 ; j > i  ; j--) {
        if (arr[j] === val) {
            return true
        }
    }
    return false
}

