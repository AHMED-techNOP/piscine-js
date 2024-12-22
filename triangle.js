function triangle(str, nbr) {
    let s = ""
    for (let i = 0; i < nbr; i++) {
        for (let j = 0; j <= i; j++) {
            s += str
        }
        if (i != nbr-1) {
        s += "\n"
        }
    } 
    return s
}
