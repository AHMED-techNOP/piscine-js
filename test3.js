function citiesOnly(arr) {
    return arr.map(ell => ell.city)
}

function upperCasingStates(arr) {
    return arr.map(ell => 
        ell.split(' ').map(el => { let x = el.split('')
        return x[0].toUpperCase() + el.slice(1)
    }).join(' ') )
}

function fahrenheitToCelsius(arr) {
    return arr.map(ell => {
        if (ell.includes("C")){
            return ell
        }
       return Math.round((parseInt(ell) -32)/1.8 )+ "°C"
    }) 
}
function trimTemp(arr) {
    return arr.map(ell => {
        ell.temperature =  ell.temperature.replaceAll(" ", "")
        return ell
          }) 
}

function tempForecasts(arr) {
    return arr.map(ell => {
        ell.temperature =  Math.round((parseInt(ell.temperature) -32)/1.8 ) + "°Celsius"
        ell.state = ell.state.split(' ').map(el => {
            let x = el.split('')
            if (x[0] !== undefined) {
            return x[0].toUpperCase() + el.slice(1)
            }
        }).join(' ')
        return String(ell.temperature + " in " + ell.city +", " +ell.state)
          }) 
}


console.log(tempForecasts([
    {
      city: 'Pasadena',
      temperature: ' 101 °F',
      state: 'calif           ornia',
      region: 'West',
    },
  ]) )
// let x = ''
// console.log(x[0].toUpperCase());
