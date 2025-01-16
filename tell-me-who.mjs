import {readdir} from 'fs/promises';

let dirPath = process.argv[2] || '.'

let x = await readdir(dirPath)
let y = x.map((ell) => { 
    ell = ell.slice(0,-5)
    let f = ell.split("_")[0]
    let last = ell.split("_")[1]
    return last + " " + f
})
y.sort()
let c = 1
for (let i of y) {
console.log(c++ + '. ' + i);

}

// let dirPath = process.argv[2] || '.';

// fs.readdir(dirPath, (err, files) => {
//     if (err) {
//         console.error('Error reading the directory:', err);
//         return;
//     }

//     const guestFiles = files.filter(file => file.endsWith('.json'));

//     const guests = guestFiles.map((file) => {
//         const name = path.basename(file, '.json');
//         const [firstname, lastname] = name.split('_');
//         return { firstname, lastname }; 
//     });

//     guests.sort((a, b) => {
//         if (a.lastname === b.lastname) {
//             return a.firstname.localeCompare(b.firstname);
//         }
//         return a.lastname.localeCompare(b.lastname);
//     });

//     guests.forEach((guest, index) => {
//         console.log(`${index + 1}. ${guest.lastname} ${guest.firstname}`);
//     });
// });
