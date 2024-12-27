function citiesOnly(arr) {
    let narr = arr.map(el => el.city)
    return narr
}

function upperCasingStates(arr) {
    return arr = arr.map(el =>
        el.split(" ").map(ell => ell[0].toUpperCase() + ell.slice(1)).join(' '))
}
function upper(str) {
     return str = str.split(" ").map(ell => ell[0].toUpperCase() + ell.slice(1)).join(' ')
}

function fahrenheitToCelsius(arr) {
    let narr = arr.map(function (el) {
        if (el.includes("C")) {
            return el;
        } else {
            return Math.floor((parseInt(el) - 32) / 1.8) + "°C"
        }
    });

    return narr;
}


function gg(str) {
    return Math.floor((parseFloat(str) - 32) / 1.8) + "°Celsius"
}


function trimTemp(obj) {
    let nobj = obj.map(function (el) {
        el.temperature = el.temperature.replaceAll(" ", "")
        return el
    });
    return nobj;
}

function tempForecasts(arr) {
    let narr = arr.map(el => gg(el.temperature) + " in " + el.city + ", " + upper(el.state))
    return narr
}

