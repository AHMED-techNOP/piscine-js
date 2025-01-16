


function fusion(obj1, obj2) {
    let nobj = {}
    for (let key in obj1) {
        nobj[key] = obj1[key]
    }
    for (let key in obj2) {

        if (typeof nobj[key] !== typeof obj2[key] ) {
            nobj[key] = obj2[key]
        } else if (typeof nobj[key] === "string") {
            nobj[key] += " " + obj2[key] 
        } else if ( typeof nobj[key] === 'number' ) {
            nobj[key] += obj2[key]  
        } else if ( typeof nobj[key] === 'object' && !Array.isArray(nobj[key]) &&  typeof obj2[key] === 'object' && !Array.isArray(obj2[key])) {
            nobj[key] = fusion(nobj[key],obj2[key])
        } else {
            nobj[key] = nobj[key].concat(obj2[key])
        }
        


    }

    return nobj

}



// function fusion(...objs) {
//     let nobj = {};

//     for (let obj of objs) {
//         for (let key in obj) {
//             if (!(key in nobj)) {
//                 nobj[key] = obj[key];
//                 continue;
//             }

//             if (Array.isArray(obj[key]) && Array.isArray(nobj[key])) {
//                 nobj[key] = nobj[key].concat(obj[key]);
//             } else if (typeof obj[key] === 'string' && typeof nobj[key] === 'string') {
//                 nobj[key] = nobj[key] + " " + obj[key];
//             } else if (typeof obj[key] === 'number' && typeof nobj[key] === 'number') {
//                 nobj[key] = nobj[key] + obj[key];

//             } else if (typeof obj[key] === 'object' && typeof nobj[key] === 'object' && !Array.isArray(obj[key]) && !Array.isArray(nobj[key])) {
//                 nobj[key] = fusion(nobj[key], obj[key]);
//             } else {
//                 nobj[key] = obj[key];
//             }
//         }
//     }

//     return nobj;
// }

// console.log(fusion(
//     { a: { b: [1, 2], c: { d: 2 } } },
//     { a: { b: [0, 2, 1], c: { d: 23 } } }
//   ));
// console.log(fusion({ a: 1, b: { c: "Salem" } }, { a: 10, x: [], b: { c: "alem" } }));