function filterEntries(obj, func) {
    let Nobj = {}
    for (let key in obj) {
        if (func(obj[key], key)) {
            Nobj[key] = obj[key]
        }
    }
    return Nobj
}
function mapEntries(obj, func) {
    let Nobj = {}
    for (let key in obj) {
       let [k,v] = func(obj[key], key) 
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

    return reduceEntries(obj, (acc ,[key,value]) => acc + (value * nutritionDB[key].calories) /100,0)
}
function lowCarbs(obj) {
    return filterEntries(obj, (value,key) =>  (value * nutritionDB[key].carbs) /100 < 50 )
}

function cartTotal(obj) {
    return mapEntries(obj, (value,key) => {
        let NNobj = {}
        for (let keyy in nutritionDB[key]) {
            NNobj[keyy] =  (value * nutritionDB[key][keyy])/100 
        }
        return [key , NNobj]
    }) 
}
