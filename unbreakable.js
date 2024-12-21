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

    let p1 = ""
    let p2 = ""
    let l = param.length-1
    
    for (let i = 0; i < param.length; i++) {
        p1 = param[0]
        p2 = param[param.length-1]
    }
        let r = []
        let s = ""
        let c = 0
        if (str.length == 0) {
            r.push('')
            return r
    }
        for (let i = 0; i <= str.length-1; i++) {
             if (str[i] == p1) {
                r.push(s)
                s = ""
                i += l
                c = 1
                continue
             }
            s += str[i]  
            if (param.length == 0) {
                r.push(str[i])
            } 
            if (i === str.length-1 && c == 0 && param.length != 0) {
                r.push(s)
            }
        }
        s = ""
        for (let i = str.length -1; i >0; i--) {
            
            if (str[i] == p2 ) {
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
console.log(split('', 'Riad'));
