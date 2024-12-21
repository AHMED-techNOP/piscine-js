function slice(str, i, j) {
    if (j == undefined || j> str.length-1) {
        j = str.length -1 
    }
    let s = ""

    if (i < 0 ) {
        i = i + str.length
    } 
    if (j<0) {
        j = j + str.length-1
    }

     if ( typeof str === "string" ) {
    for (let x = i; x <= j; x++) {
            s += str[x]
        }
         return s
    }
    
    let r = []

    if ( Array.isArray(str) ) {
    for (let y = i; y <= j; y++) {
            r.push(str[y])
        }
        return r
    }
}