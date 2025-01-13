function addWeek(date) {
    let arr = [
        "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday",
        "secondMonday", "secondTuesday", "secondWednesday", "secondThursday",
        "secondFriday", "secondSaturday", "secondSunday"
    ]
    let firstDate = new Date('0001-01-01')
    let newDate = (date - firstDate)*1000*60*60*24
    return arr[newDate%14]
}

function timeTravel(obj) {
    let year = obj.date
    let res = new Date(year.getFullYear(),year.getMonth(),year.getDate(),obj.hour,obj.minute,obj.second)    
    return res
}

// console.log(timeTravel({
//     date: new Date('2020-05-29 23:25:22'),
//     hour: 21,
//     minute: 22,
//     second: 22,
//   })
//   );

// let x = new Date(2000,10,20,11,20,30)    
// console.log(x);
let date =  new Date('2020-05-29 23:25:22')

function isValid(date) {
  
    if (isNaN(date) || date === '') {
      return false
    }
    return true
  }

  console.log((date));
  

function firstDayWeek(week,year) {
    let x = new Date(0,0,((week)*7-6))
    x.setFullYear(year)
    while (x.getDay() != 1 && x.getDate() != 1) {
        x.setDate(x.getDate()-1)
    }
    let month = x.getMonth()+1
    let day = x.getDate()
}


function forEach(arr, func) {
    for (let i = 0; i < arr.length; i++) {
        func(arr[i],i,arr)
        
    }
}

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
    return reduceEntries(obj, (acc, [key,value]) =>   )
}