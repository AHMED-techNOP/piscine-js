function multiply(a, b) {
    let ress = 0
    let cc = 0
    if (a < 0 && b > 0) {
        a = -a
        cc++
    }
    if (a > 0 && b < 0) {
        b = -b
        cc++
    }
    if (a < 0 && b < 0) {
        a = -a
        b = -b
    }
    for (let i =0 ; i< b ; i++) {
        ress += a
    }
    if (cc === 0) {
        return ress
    }
    return -ress
}
    console.log(multiply(34, 78) === 2652);
    
function divide(a, b) {
    if (b == 0) {
        return undefined
    }
    let k = 0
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
    let x = a
    let c = 0

    for (let i = 0 ; i< x ; i++) {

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
    let c = 0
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
    let x = a
    let y = 0
    for (let i = 0 ; i< x ; i++) {

    if (a >= b) {
     a = a - b
        }
     if (a < b && c == 0) {
        return a
     }
    }
    return -a
}