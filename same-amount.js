function sameAmount(str,reg1, reg2) {
    const rgx1 = new RegExp(reg1,"g")
    const rgx2 = new RegExp(reg2,"g")
   let c1 = (str.match(rgx1) || []).length
   let c2 = (str.match(rgx2) || []).length
// console.log(c1);
// console.log(c2);


   return c1 === c2
}
// const data = `qqqqqqq q qqqqqqqfsqqqqq q qq  qw w wq wqw  wqw
//  ijnjjnfapsdbjnkfsdiqw klfsdjn fs fsdnjnkfsdjnk sfdjn fsp fd`

// console.log(sameAmount(data, /q /, /qqqqqqq/));
