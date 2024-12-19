const is = {}

is.num = function(num){
    return typeof num === 'number'
}

is.nan = function (nan) {
    // return Number.isNaN(nan)
    return nan != nan
}

is.str = function (str) {
    return typeof str === 'string'
}
is.bool = function (bool) {
   return typeof bool === 'boolean'
}

is.undef = function (undef) {
    return typeof undef === 'undefined'
 }

 is.def = function (def) {
    return typeof def != 'undefined'
 }

 is.arr = function (arr) {
    return Array.isArray(arr)
 }

 is.obj = function (obj) {
    return obj != null && !Array.isArray(obj) && typeof obj === 'object'
 }
 is.fun = function (fun) {
    return typeof fun === 'function'
 }

 is.truthy = function (truthy) {
    if (truthy === true) {
        return true
    }else {
        return false
    }
 }
 is.falsy = function (falsy) {
    if (falsy === false) {
        return true
    }else {
        return false
    }
 }

