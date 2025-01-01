function invert(obj) {
    let Nobj = {}
    for (let key in obj) {
        Nobj[obj[key]] = key
    }
    return Nobj 
}
