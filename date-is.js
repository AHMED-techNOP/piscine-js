function isValid(d) {
  if ( d === '' || isNaN(d)) {
    return false
  }
  return true
  // return (!isNaN(d) || d === '' || typeof d !== 'string')
}
// let x = new Date(1488370835081)
// console.log(isValid(new Date('')));
// const result = toDate(new Date(2014, 1, 11, 11, 30, 30))


// console.log(isValid(new Date()));
