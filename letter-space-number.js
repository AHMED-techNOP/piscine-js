function letterSpaceNumber(str) {
    const regex = /[a-zA-Z] \d(?!\d)/g; // Matches a letter, space, and single digit not followed by a letter
    return str.match(regex) || [];
    
}
console.log(letterSpaceNumber('example 1, example 20')); 
console.log(letterSpaceNumber('a 3 b 4 c 10'));
console.log(letterSpaceNumber('x 7y, z 5, w 8')); 