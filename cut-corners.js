function AfterComma(float) {
    if (float<0){ 
        float = -float
    }
    while (float >= 1) {
        let x = 1
        while (x <= float) {
            x *= 10
        }
        float -= (x/10)
    }
    return float
}
function round(float) {
    if (float === Infinity) {
        return Infinity
    }
    if (float === -Infinity) {
        return -Infinity
    }
    let AfC =  AfterComma(float)

    if (float >= 0 && AfC >= 0.5) { 
    return float - AfC + 1
    }
    if (float >= 0 && AfC < 0.5) { 
        return float - AfC
        }

     if (float < 0 && float >= -0.5 && AfC <= 0.5) { 
        return -0
        }

    if (float < 0 && AfC <= 0.5) { 
        return float + AfC
        }
        
    if (float < 0 && AfC > 0.5) { 
        return float + AfC -1
        }
}

function ceil(float) {
    if (float === Infinity) {
        return Infinity
    }
    if (float === -Infinity) {
        return -Infinity
    }
    if (float === 0) {
        return 0
    }
    
    let AfC =  AfterComma(float)

    if (float > 0 ) { 
    return float - AfC +1
    }
    

     if (float < 0 && float > -1) { 
        return -0
        }

    if (float < 0) { 
        return float + AfC
        }      
}

function floor(float) {
    if (float === Infinity) {
        return Infinity
    }
    if (float === -Infinity) {
        return -Infinity
    }
    if (float === 0) {
        return 0
    }
    let AfC =  AfterComma(float)
    if (float > 0) { 
    return float - AfC
    }
    if (float < 0) { 
        return float + AfC-1
        }
}
function trunc(float) {
    if (float === Infinity) {
        return Infinity
    }
    if (float === -Infinity) {
        return -Infinity
    }
    let AfC =  AfterComma(float)

    if (float >= 0) { 
    return float - AfC 
    }
     if (float < 0 && float > -1) { 
        return -0
        }

    if (float < 0) { 
        return float + AfC
        }
}
const nums = [3.7, -3.7, 3.1, -3.1]
console.log(nums.map(round))