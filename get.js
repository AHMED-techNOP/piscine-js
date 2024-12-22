function get(src, path) {

    let p = path.split('.')
    let k = ""
    let v = ""
    let i = 0
    if (p.length == 2) {
        k = p[0]
        v = p[1]
    }
    if (p.length == 3) {
        k = p[0]
        i = p[1]
        v = p[2]
    }
    

    if (k === "") {
        return src[v]
    }


    if (src[k] === undefined) {
        return undefined
    }

    return src[k][i][v]


}

// const src = { a: [{ b: 't' }] }
// const path = 'a.0.b'

// console.log(src['a'][0]['b']);
// // console.log(get(src, path))
