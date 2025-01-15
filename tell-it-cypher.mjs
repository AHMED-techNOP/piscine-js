import fs from 'fs';
import path from 'path';

const filePath = process.argv[2];
const action = process.argv[3];
const newFileName = process.argv[4] || (action === 'encode' ? 'cypher.txt' : 'clear.txt');

const ensureDirectoryExistence = (filePath) => {
    const dirname = path.dirname(filePath);
    if (!fs.existsSync(dirname)) {
        fs.mkdirSync(dirname, { recursive: true });
    }
};

fs.readFile(filePath, (err, data) => {
    if (err) {
        console.error('Error reading the file:', err);
        return;
    }

    if (action === 'encode') {
        const encodedData = data.toString('base64');
        const outputFilePath = path.join(path.dirname(filePath), newFileName);

        ensureDirectoryExistence(outputFilePath);

        fs.writeFile(outputFilePath, encodedData, (err) => {
            if (err) {
                console.error('Error writing the encoded file:', err);
            } else {
                console.log(`File encoded and saved as ${newFileName}`);
            }
        });
    } else if (action === 'decode') {
        const decodedData = Buffer.from(data.toString(), 'base64');

        const outputFilePath = path.join(path.dirname(filePath), newFileName);

        ensureDirectoryExistence(outputFilePath);

        fs.writeFile(outputFilePath, decodedData, (err) => {
            if (err) {
                console.error('Error writing the decoded file:', err);
            } else {
                console.log(`File decoded and saved as ${newFileName}`);
            }
        });
    } else {
        console.log("Please provide a valid action: 'encode' or 'decode'.");
    }
});
