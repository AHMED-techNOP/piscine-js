function arrToSet(arr) {
    return new Set(arr)
}
function arrToStr(arr) {
    return arr.join()
}
function setToArr(arr) {
    return [...arr]
}
function setToStr(set) {
    return setToArr(set).join('')
}

function strToArr(str) {
    return str.split('')
}

function strToSet(str) {
    return new Set(strToArr(str))
}

function mapToObj(map) {
    let obj = {}
    for (let val of map){
        obj[val[0]] = val[1]
    }
    return obj

}

function objToArr(obj) {
    let arr =  []
    for (let key in obj){
        arr.push(obj[key])
    }
    return arr
}

function objToMap(obj) {
    let map = new Map()
    for (let key in obj){
        map.set(key , obj[key])
    }
    return map
}

function arrToObj(arr) {
    let obj = {}
    for (let val in arr){
        obj[val] = val[1]
    }
    return obj

}

function strToObj(str) {
    let obj = {}
    let i = 0
    for (let val of str){
        obj[i] = val
        i++
    }
    return obj

}
const userMap = new Map([
    ['name', 'Alice'],
    ['age', 30],
    ['isStudent', true]
]);

const obj = { x: 45, y: 75, radius: 24 }
const map = new Map()
const str = 'hello'
const arr = [1, 2, 1, 3]
let gg = new Set(arr)
console.log(strToObj(str));
