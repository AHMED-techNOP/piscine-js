function invert(obj) {
    let Nobj = {}
    for (let key in obj) {
        if (Object.hasOwn(obj,key)) {
            Nobj[obj[key]] = key
       }
    }
    return Nobj 
}

