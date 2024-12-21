function round(float) {
    if (float === Infinity) {
        return Infinity
    }
    if (float === -Infinity) {
        return -Infinity
    }
    if (float > 0) { 
    return parseInt(float + 0.5)
    }
    if (float < 0) { 
        return parseInt(float - 0.5)
        }
}

function ceil(float) {
    if (float === Infinity) {
        return Infinity
    }
    if (float === -Infinity) {
        return -Infinity
    }
    if (float === parseInt(float)) {
        return float
    }
    if (float > 0 && float > parseInt(float)) {
        return parseInt(float) + 1 
    }
    if (float < 0 && float < parseInt(float)) {
        return parseInt(float)
    }
}
function floor(float) {
    if (float === Infinity) {
        return Infinity
    }
    if (float === -Infinity) {
        return -Infinity
    }
    if ((float) === parseInt(float)) {
        return float
    }
    if (float > 0 && float > parseInt(float)) {
        return parseInt(float) 
    }
    if (float < 0 && float < parseInt(float)) {
        return parseInt(float) -1 
    }
}

function trunc(float) {
    if (float === Infinity) {
        return Infinity
    }
    if (float === -Infinity) {
        return -Infinity
    }
    if (parseInt(float) === 0) {
        return -parseInt(float)
    }
    if ((float) === parseInt(float)) {
        return float
    }
    if (float > 0 && float > parseInt(float)) {
        return parseInt(float) 
    }
    if (float < 0 && float < parseInt(float)) {
        
        return parseInt(float)
    }
}

console.log(trunc(-0.123));
