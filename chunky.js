function chunk(arr , size) {
    let r = []
    let sr = []
    for (let i = 0; i < arr.length; i++) {
            sr.push(arr[i])
        if (sr.length === size || i == arr.length-1) {
        r.push(sr)
        sr = []
        }
    }
    return r
}