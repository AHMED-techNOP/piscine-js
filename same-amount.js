function sameAmount(str,reg1, reg2) {
   let c1 = (str.match(reg1) || []).length
   let c2 = (str.match(reg2) || []).length

   if(c1 === 0 && c2 === 0) {
    return false
   }
   return c1 === c2
}


// console.log(sameAmount('data', /q /, /qqqqqqq/));
