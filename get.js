function get(src, path) {
    const parts = path.split('.');
    let current = src;

    for (let part of parts) {
        if (current === undefined) {
            return undefined;
        }

        current = current[part];
    }

    return current;
}


// const src = { nested: { key: 'peekaboo' } }
// const path = 'nested.key'

// console.log(src['key']);
// // console.log(get(src, path))
