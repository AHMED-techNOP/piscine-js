function longWords(arr) {
    return arr.every(ell => ell.length >= 5 )
}

function oneLongWord(arr) {
    return arr.some(ell => ell.length >= 10 )
}

function noLongWords(arr) {
    return !arr.some(ell => ell.length >= 7 )
}