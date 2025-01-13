function filterShortStateName(arr) {
    return arr.filter(ell => ell.length < 7)
}

function filterStartVowel(arr) {
    return arr.filter(ell => /[aeiou]/i.test(ell[0]))
}

function filter5Vowels(arr) {

    return arr.filter(ell => {
        let c = 0
        ell.split('').map(el => {
            if (/[aeiou]/i.test(el)) {
                c++
            }
        })
        return c == 5
    })
}

function multiFilter(arr) {

    return arr.filter(ell => {
        if (ell.capital.length >= 8 && !/[aeiou]/i.test(ell.name[0]) && /[aeiou]+/i.test(ell.tag) && ell.region !== "South") {
            return ell
        }

    })
}


function longWrds(arr) {
    return !(arr.some(el => el.length >= 7))
}

function lonrds(arr) {
    return arr.some(el => el.length >= 10)
}

function adder(arr, acc) {

    return arr.reduce((ell1, ell2) => ell1 + ell2, acc)
}

function adder(arr, acc) {

    return arr.reduce((ell1, ell2) => ell1 + ell2, acc)
}

function forEach(arr, func) {
    arr.forEach(ell => func(ell))
}

function map(arr, func) {
    let r = []
    for (let i = 0; i < arr.length; i++) {
        r.push(func(arr[i], i, arr))
    }
    return r
}
function flatMap(arr, func) {
    let r = []
    for (let i = 0; i < arr.length; i++) {
        let x = func(arr[i], i, arr)
        if (Array.isArray(x)) {
            r.push(...x)
        } else {
            r.push(x)
        }
    }
    return r
}

function flatMapp() {
    let x = [1,2,3,3]
    let r = []

    r.push(x)
    return r

}
// let x = [{
//     tag: 'aaCeT',
//     name: 'Connecticut',
//     capital: 'Hartgford',
//     region: 'Northeast',
//   },
//   ]
let x = ["yllug", "mkkfthjyftug", "vbfjv"]
console.log(flatMapp());


function getArchitects() {
    let r1 = []
    let data1 = document.getElementsByTagName('a')
    for (let ell of data1) {
        r1.push(ell)
    }
    let r2 = []
    let data2 = document.getElementsByTagName('span')
    for (let ell of data2) {
        r2.push(ell)
    }
    return [r1,r2]
}

function getClassical() {
    let r1 = []
    let data1 = document.getElementsByClassName('classical')
    for (let ell of data1) {
        r1.push(ell)
    }
    let r2 = []
    let data2 = document.querySelector('a:not(.classical)')
    for (let ell of data2) {
        r2.push(ell)
    }
    return [r1,r2]
}


function getActive() {
    let r = Array.from(document.getElementsByClassName('classical'))
    let r1 = r.filter(ell => ell.classList.contains('active'))
    let r2 = r.filter(ell => !ell.classList.contains('active'))
    return [r1,r2]
}

export function getBonannoPisano() {
    let BonannoPisano = document.getElementById('BonannoPisano')
    let arr1 = Array.from(document.getElementsByClassName('classical'))
    let Active = arr1.filter( ele => ele.classList.contains('active') && ele !== BonannoPisano)
    return [BonannoPisano,Active]
}