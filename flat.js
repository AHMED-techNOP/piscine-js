function flat(arr, nb) {
    if (nb === undefined ) {
        nb = 1
    }
    let r = []
    let c = 1
    let stop = 0
    while (c <= nb) {
        for (let i = 0; i < arr.length; i++) {
            if (Array.isArray(arr[i])) {
                for (const x of arr[i]) {
                    r.push(x)
                } 
                stop = 1
                continue
            }
            r.push(arr[i])
        }
        if (stop === 0 && nb === Infinity) {
            return arr
        }
        stop = 0
        arr = r
        c++
        r = []
    }
    return arr
}




// // const arr2 = [0, 1, [2, [3, [4, 5]]]];

// // console.log(arr2.flat());
// console.log(flat([1]));