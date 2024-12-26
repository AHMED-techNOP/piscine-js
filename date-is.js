function isValid(date) {
  
  if (isNaN(date) || date === '') {
    return false
  }
  return true
}
function isAfter(d1,d2) {
//   if (!isValid(d1) || !isValid(d2)){
// return false
//   }
  if (d1 > d2 ) {
    return true
  }
  return false
}
function isBefore(d1,d2) {
  if (d1 < d2 ) {
    return true
  }
  return false
}
function isFuture(d) {
  if (isValid(d) && d > Date.now()){
    return true
  }
  return false
}

function isPast(d) {
  if (isValid(d) && d < Date.now()){
    return true
  }
  return false
}
