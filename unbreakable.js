function join(arr , param) {
    let s = ""
    for (let i = 0; i <= arr.length-1; i++) {
        s += arr[i] 
        if (i != arr.length-1) {
        s += param
        }
    }
    return s
}

function split(str , param) {
    let r = []
    let s = ""
    for (let i = 0; i <= str.length-1; i++) {
         if (str[i] == param) {
            r.push(s)
            s = ""
            continue
         }
        s += str[i]   
    }
    s = ""
    for (let i = str.length -1; i >0; i--) {
        
        if (str[i] == param) {
            let st = ""
        for (let i = s.length -1; i >= 0; i--) {
            st += s[i]   
        }
            r.push(st)
            break
         }
        s += str[i]
    }
    return r
}


