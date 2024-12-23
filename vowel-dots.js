const vowels = /[aeiouAEIOU]/
function vowelDots(str) {
   let s = ""
   
   for (let I = 0; I < str.length; I++) {
    s += str[I]
    if (vowels.test(str[I])){
        s += "."
    }
   }
   return s
//    return str.replace(vowels, (match) => match + '.');
}

// console.log(vowelDots("ksdjghb kuesdygby ekdue eyg eig"));
