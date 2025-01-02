function filterKeys(obj, func) {
    let Nobj = {}
    for (let key in obj) {
        if (func(key)) {
            Nobj[key] = obj[key]
        }
    }
    return Nobj
}
function mapKeys(obj, func) {
    let Nobj = {}
    for (let key in obj) {
        Nobj[func(key)] = obj[key]
    }
    return Nobj
}

function reduceKeys(obj, func, acc) {
    for (let key in obj) {
        if (acc === undefined) {
            acc = [key]
        } else {
            acc = func(acc,key)
        }
    }
    return acc.join("")
}