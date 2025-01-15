import fs from 'fs'

let input = process.argv[2]
 if (input) {
    let x = input.split(' ')
    let s = ''
    for (let y of x) {
       for (let j = 0; j < y.length; j++) {
        if (j+1 > Math.ceil((y.length)/2)) {
            s += y[j]
        }
       }
       for (let j = 0; j < y.length; j++) {
        if (j+1 <= Math.ceil((y.length)/2)) {
            s += y[j]
        }
       }
        s += " "

    }
    fs.writeFile('verydisco-forever.txt', s.trim(), () => {})
 } else {
    console.log("Please provide an input string.");
 }