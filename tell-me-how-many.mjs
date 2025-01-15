import fs from 'fs';

let dirPath = process.argv[2] || '.'; 

fs.readdir(dirPath, (err, files) => {
    if (err) {
        console.error('Error reading the directory:', err);
        return;
    }

    console.log(files.length);
});
