function vowelDots(str) {
   let s = ""
   let vowels = /[aeiouAEIOU]/
   for (let I = 0; I < str.length; I++) {
    s += str[I]
    if (vowels.test(str[I])){
        s += "."
    }
   }
   return s
}

// console.log(vowelDots("ksdjghb kuesdygby ekdue eyg eig"));
