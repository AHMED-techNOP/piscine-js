function adder(arr,ini) {
    if (ini === undefined){
        ini = 0
    }
    return arr = arr.reduce((sum , num) => sum + num , ini)
}
function sumOrMul(arr,ini) {
    if (ini === undefined){
        ini = 0
    }
    return arr = arr.reduce((sum , num) => {
        if (num % 2 === 0) {
           return sum * num
        } else {
            return sum + num
        }   
    }, ini)
}

function funcExec(arr, ini) {
    if (ini === undefined){
        ini = 0
    }
    return arr = arr.reduce((sum , num) => num(sum) , ini)
}


//  let x = [5,2,3,2]
//  console.log(sumOrMul(x));
 