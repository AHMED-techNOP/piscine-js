function longWords(arr) {
    return arr.every(ell => ell.length >= 5 )
}

function longWords(arr) {
    return arr.some(ell => ell.length >= 10 )
}

function longWords(arr) {
    return !arr.some(ell => ell.length >= 7 )
}