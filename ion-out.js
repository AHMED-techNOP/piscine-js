function ionOut(str) {
    let r = /tion/
    let r2 = /ion/
     let r3 = /,/
    let arr = []
    let s = str.split(" ")
    
    for (let i = 0; i < s.length; i++) {
        if (r.test(s[i])) {
            let y = s[i].replace(r2, (match) => "")
            y = y.replace(r3, (match) => "")
            arr.push(y)
        }
    }
    return arr
}

// console.log(ionOut(' 1st position is the vision of the 2nd position'));
