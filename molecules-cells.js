function RNA(str) {
    let s = ""
    for (let i = 0; i < str.length; i++) {
       if (str[i] == "G") {
        s += "C"
       }
       if (str[i] == "C") {
        s += "G"
       }
       if (str[i] == "T") {
        s += "A"
       }
       if (str[i] == "A") {
        s += "U"
       }   
    }
    return s
}
function DNA(str) {
    let s = ""
    for (let i = 0; i <= str.length-1; i++) {
       if (str[i] == "C") {
        s += "G"
       }
       if (str[i] == "G") {
        s += "C"
       }
       if (str[i] == "A") {
        s += "T"
       }
       if (str[i] == "U") {
        s += "A"
       }   
    }
    return s
}

