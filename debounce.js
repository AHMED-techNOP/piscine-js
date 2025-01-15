function debounce(func, wait) {
      let timout 
      return (...args) => {
        clearTimeout(timout)
        timout = setTimeout(() => {
            func(...args) 
        },wait)
      }
}

// console.log(debounce(console.log("jfh"), 2000));

export function opDebounce(func, wait, leading) {
   let timout
   return (...args) => {
    if (leading) {
        func(...args) 
        leading = false
    }
    clearTimeout(timout)
    timout = setTimeout(() => {
        func(...args)
    },wait)
   }
}                          



// // setTimeout(() => opDebounce(logMessage()), 5000);
// setTimeout(() => debounce(console.log("Finalfghfgj call") ), 3000);
 
 
//  let hh = opDebounce(console.log, 1000, { leading : true})
//  hh("kuyf")
//  hh("ujg")
//  hh("kjgf")