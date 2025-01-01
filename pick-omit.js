function pick(obj , str) {
    let nobj = {}
    if (!Array.isArray(str)) {
        str = [str]
    }
    for (let key in obj) {
        if (str.includes(key) && Object.hasOwn(obj,key)) {
            nobj[key] = (obj[key])
        }
    }
    return nobj
}

function omit(obj , str) {
    let nobj = {}
    if (!Array.isArray(str)) {
        str = [str]
    }
    for (let key in obj) {
        if (!str.includes(key) && Object.hasOwn(obj,key)) {
            nobj[key] = (obj[key])
        }
    }
    return nobj
}