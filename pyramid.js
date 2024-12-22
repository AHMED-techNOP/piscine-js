function pyramid(str, nbr) {
    let s = ""
    for (let i = 0; i < nbr; i++) {
        for (let k = 0; k < (nbr - i - 1) * (str.length) ; k++) {
            s += " "
        }
        for (let j = 0; j <= i; j++) {
            s += str
        }
        for (let j = 1; j <= i; j++) {
            s += str
        }
        if (i !== nbr-1) {
        s += "\n"
        }
    } 
    return s
}

// console.log(pyramid('{}', 12));
