function cutFirst(str) {
    let s = ""
    for (let i = 2; i < str.length; i++) {
        s += str[i]
    }
    return s
}
function cutLast(str) {
    let s = ""
    for (let i = 0; i < str.length-2; i++) {
        s += str[i]
    }
    return s
}
function cutFirstLast(str) {
    let s = ""
    for (let i = 2; i < str.length-2; i++) {
        s += str[i]
    }
    return s
}
function keepFirst(str) {
    let s = ""
    for (let i = 0; i< str.length && i < 2; i++) {
        s += str[i]
    }
    return s
}

function keepLast(str) {
    let s = ""
    if (str.length < 2) {
        return str
    } 

    for (let i = str.length-2; i < str.length; i++) {
        s += str[i]
    }
    return s
}

function keepFirstLast(str) {
    if (str.length < 4){
        return str
    }
    return  keepFirst(str) + keepLast(str)
}

