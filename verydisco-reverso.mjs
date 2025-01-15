import fs from 'fs';

let file = process.argv[2];

if (file) {
    fs.readFile(file, 'utf8', (err, data) => {
        if (err) {
            console.error('Error reading the file:', err);  
            return;
        }

        let words = data.split(' ');
        let restoredText = '';

        for (let word of words) {
            let mid = Math.floor(word.length / 2);
            let firstHalf = word.slice(mid);
            let secondHalf = word.slice(0, mid);

            restoredText += firstHalf + secondHalf + ' ';
        }

        console.log(restoredText.trim());
    });
} else {
    console.log("Please provide a file name as the first argument.");
}
