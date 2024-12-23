function vowelDots(str) {
    let vowels = /a/
    let s = ""
    for (let i = 0; i < str.length; i++) {
        s += str[i]
        if (str[i]== "a"|| str[i]== "e"|| str[i]== "i"|| str[i]== "o"||str[i]== "u") {
            s += "."
        }
    }
    return s
}
// console.log(vowelDots("ksdjghb kuesdygby ekdue eyg eig"));
