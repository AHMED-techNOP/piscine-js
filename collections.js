function arrToSet(arr) {
    return new Set(arr)
}
function arrToStr(arr) {
    return arr.join("")
}
function setToArr(arr) {
    return [...arr]
}

function setToStr(arr) {
    return [...arr].join("")
}

function strToArr(str) {
    return [...str]
}

function strToSet(str) {
    return new Set(str)
}

function mapToObj(map) {
    let obj = {}
    for (let pair of map) {
        obj[pair[0]] = pair[1]
    }
    return obj
}




const mySet = "ggggg"
console.log(strToSet(mySet))