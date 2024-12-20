function multiply(a, b) {
    res = 0
    c = 0
    if (a < 0 && b > 0) {
        a = -a
        c++
    }
    if (a > 0 && b < 0) {
        b = -b
        c++
    }
    if (a < 0 && b < 0) {
        a = -a
        b = -b
    }
    for (i =0 ; i< b ; i++) {
        res += a
    }
    if (c == 0) {
        return res
    }
    return -res
}
    
function divide(a, b) {
    if (b == 0) {
        return undefined
    }
    k = 0
    if (a < 0 && b < 0) {
        a = -a
        b = -b
    }
    if (a < 0 && b > 0) {
        a = -a
        k++
    }
    if (a > 0 && b < 0) {
        b = -b
        k++
    }
    x = a
    c = 0

    for (i =0 ; i< x ; i++) {

    if (a >= b) {
     a = a - b
        c++
        }
     if (a < b && k == 0) {
        return c
     }
    } 
    if (c == 0) {
        return 0
    }
    return -c
}

function modulo(a, b) {
    c = 0
    if (b == 0) {
        return undefined
    }
    if (a < 0 && b < 0) {
        a = -a
        b = -b
        c++
    }
    if (a < 0 && b > 0) {
        a = -a
    }

    if (a > 0 && b < 0) {
        b = -b
        c++
    }
    x = a
    y = 0
    for (i =0 ; i< x ; i++) {

    if (a >= b) {
     a = a - b
        }
     if (a < b && c == 0) {
        return a
     }
    }
    return -a
}

