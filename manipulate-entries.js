function filterEntries(obj, func) {
    let Nobj = {}
    for (let key in obj) {
        if (func([key, obj[key]])) {
            Nobj[key] = obj[key]
        }
    }
    return Nobj
}
function mapEntries(obj, func) {
    let Nobj = {}
    for (let key in obj) {
       let [k,v] = func([key, obj[key]]) 
            Nobj[k] = v
        
    }
    return Nobj
}
function reduceEntries(obj, func, acc) {
    for (let key in obj) {
        if (acc === undefined) {
            acc = obj[key]
        } else {
            acc = func(acc, [key, obj[key]])
        }
    }
    return acc
}

function totalCalories(obj) {

    return reduceEntries(obj, (acc ,[key,value]) => acc + (value * nutritionDB[key].calories) /100,0).toFixed(1)
}
function lowCarbs(obj) {
    return filterEntries(obj, ([key,value]) =>  (value * nutritionDB[key].carbs) /100 < 50 ).toFixed(1)
}

function cartTotal(obj) {
    return mapEntries(obj, ([key,value]) => {
        let NNobj = {}
        for (let keyy in nutritionDB[key]) {
            NNobj[keyy] =  (value * nutritionDB[key][keyy])/100 
        }
        return [key , NNobj]
    }) 
}

// const nutritionDB = {
//     tomato:  { calories: 18,  protein: 0.9,   carbs: 3.9,   sugar: 2.6, fiber: 1.2, fat: 0.2   },
//     vinegar: { calories: 20,  protein: 0.04,  carbs: 0.6,   sugar: 0.4, fiber: 0,   fat: 0     },
//     oil:     { calories: 48,  protein: 0,     carbs: 0,     sugar: 123, fiber: 0,   fat: 151   },
//     onion:   { calories: 0,   protein: 1,     carbs: 9,     sugar: 0,   fiber: 0,   fat: 0     },
//     garlic:  { calories: 149, protein: 6.4,   carbs: 33,    sugar: 1,   fiber: 2.1, fat: 0.5   },
//     paprika: { calories: 282, protein: 14.14, carbs: 53.99, sugar: 1,   fiber: 0,   fat: 12.89 },
//     sugar:   { calories: 387, protein: 0,     carbs: 100,   sugar: 100, fiber: 0,   fat: 0     },
//     orange:  { calories: 49,  protein: 0.9,   carbs: 13,    sugar: 9,   fiber: 0.2, fat: 0.1   },
//   }

//   const groceriesCart = { orange: 500, oil: 20, sugar: 480 }

// console.log('Total calories:')
// console.log(totalCalories(groceriesCart))
// console.log('Items with low carbs:')
// console.log(lowCarbs(groceriesCart))
// console.log('Total cart nutritional facts:')
// console.log(cartTotal(groceriesCart))
// // console.log(filterEntries(groceriesCart, ([, v]) => v < 300));
// let x =  -1921.3999999999999
// console.log(Math.ceil(x));
