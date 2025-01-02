function filterValues(obj, func) {
    let Nobj = {}
    for (let key in obj) {
        if (func(obj[key], key)) {
            Nobj[key] = obj[key]
        }
    }
    return Nobj
}
function mapValues(obj, func) {
    let Nobj = {}
    for (let key in obj) {
        Nobj[key] = func(obj[key], key)
    }
    return Nobj
}

function reduceValues(obj, func, acc) {
    for (let key in obj) {
        if (acc === undefined) {
            acc = obj[key]
        } else {
            acc = func(acc, obj[key], key)
        }
    }
    return acc
}


