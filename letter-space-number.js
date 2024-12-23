function letterSpaceNumber(str) {
    const regex = /[a-zA-Z] \d(?!\d)(?![a-zA-Z])/g; // Matches a letter, space, and single digit not followed by a letter
    return str.match(regex) || [];
    
}
// console.log(letterSpaceNumber('example 1, example 20')); 
// console.log(letterSpaceNumber('I like 7up.'));
// console.log(letterSpaceNumber('x 7y, z 5, w 8')); 
