function round(float) {
    if (float === Infinity) {
        return Infinity
    }
    if (float === -Infinity) {
        return -Infinity
    }
    if (float > 0) { 
    return float + 0.5 | 0
    }
    if (float < 0) { 
        return float - 0.5 | 0
        }
}

function ceil(float) {
    if (float === Infinity) {
        return Infinity
    }
    if (float === -Infinity) {
        return -Infinity
    }
    if (float === (float | 0)) {
        return float
    }
    if (float > 0 && float > (float | 0)) {
        return (float | 0) + 1 
    }
    if (float < 0 && float < (float | 0)) {
        return (float | 0)
    }
}
function floor(float) {
    if (float === Infinity) {
        return Infinity
    }
    if (float === -Infinity) {
        return -Infinity
    }
    if ((float) === (float | 0)) {
        return float
    }
    if (float > 0 && float > (float | 0)) {
        return (float | 0) 
    }
    if (float < 0 && float < (float | 0)) {
        return (float | 0) -1 
    }
}

function trunc(float) {
    if (float === Infinity) {
        return Infinity
    }
    if (float === -Infinity) {
        return -Infinity
    }
    if ((float) === (float | 0)) {
        return float
    }
    if (float > 0 && float > (float | 0)) {
        return (float | 0) 
    }
    if (float < 0 && float < (float | 0)) {
        if ((float | 0) == 0) {
            return -(float | 0)
        }
        return (float | 0)
    }
}

