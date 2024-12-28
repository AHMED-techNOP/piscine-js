
function fold(arr, func, ac) {
    for (let i = 0; i < arr.length; i++) {
        ac = func(ac , arr[i])
    }
    return ac
}
function foldRight(arr, func, ac) {
    for (let i = arr.length-1; i >= 0 ; i--) {
        ac = func(ac , arr[i])
    }
    return ac
}

function reduce(arr, func) {
    if (arr.length< 1){
        throw new Error("error")
    }
    let ac = arr[0]
    for (let i = 1; i < arr.length; i++) {
        ac = func(ac , arr[i])
    }
    return ac
}

function reduceRight(arr, func) {
    if (arr.length< 1){
        throw new Error("error")
    }
    let ac = arr[arr.length - 1]
    for (let i = arr.length-2; i >= 0 ; i--) {
        ac = func(ac , arr[i])
    }
    return ac
}


// const adder = (a, b) => a + b

// console.log(foldRight([1, 2, 3], adder, 2));
