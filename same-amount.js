function sameAmount(str,reg1, reg2) {
   let c1 = (str.match(reg1) || []).length
   let c2 = (str.match(reg2) || []).length

   return c1 === c2
}


// console.log(sameAmount('hello world', /o/g, /o/g));
