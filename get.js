function get(src, path) {
    let s = ""
    let k = ""
    let v = ""
    for (let i = 0; i < path.length; i++) {
        if (path[i] === ".") {
            k = s
            s = ""
            continue
        }
        s += path[i]
        if (i === path.length-1) {
            v = s
        }
    }

    if (k === "") {
        return src[v]
    }
    if (src[k] === undefined) {
        return undefined
    }

    return src[k][v]
}

// const src = { nested: { key: 'peekaboo' } }
// const path = 'nested.key'
// // console.log(src['nested']['key']);
// console.log(get(src, path))
