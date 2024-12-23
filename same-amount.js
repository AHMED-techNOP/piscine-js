function sameAmount(str,reg1, reg2) {
   let c1 = (str.match(reg1) || []).length
   let c2 = (str.match(reg2) || []).length


   return c1 === c2
}
// const data = `qqqqqqq q qqqqqqqfsqqqqq q qq  qw w wq wqw  wqw
//  ijnjjnfapsdbjnkfsdiqw klfsdjn fs fsdnjnkfsdjnk sfdjn fsp fd`

// console.log(sameAmount(data, /q /, /qqqqqqq/));
