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

function objToMap(obj) {
    let map = new Map()
    for (let key in obj) {
        map[key] = obj[key]
        // map.set(key, obj[key])
    }
    return map
}

function objToArr(obj) {
    // return Object.entries(obj)
    let arr = []
    for (let key in obj) {
        // arr[arr.length] = [key, obj[key]];
        arr.push([key, obj[key]])
    }
    return arr
}

function arrToObj(arr) {
    let obj = {}
    for (let sl of arr) {
        obj[sl[0]] = sl[1]
    }
    return obj
}

function strToObj(str) {
    let obj = {}
    for (let element in str) {
        obj[element] = str[element]
    }
    return obj
}

