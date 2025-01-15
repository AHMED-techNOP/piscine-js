import { readFile } from "fs/promises";

let file = process.argv[2];

if (file) {
    let input = await readFile(file, 'utf8')

        let words = input.split(' ');
        let restoredText = '';
        for (let word of words) {
            let mid = Math.floor(word.length / 2);
            let firstHalf = word.slice(mid);
            let secondHalf = word.slice(0, mid);

            restoredText += firstHalf + secondHalf + ' ';
        }

        console.log(restoredText.trim());
    
} else {
    console.log("Please provide a file name as the first argument.");
}
