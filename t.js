function addWeek(date) {
    let arr = [
        "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday",
        "secondMonday", "secondTuesday", "secondWednesday", "secondThursday",
        "secondFriday", "secondSaturday", "secondSunday"
    ]
    let x = new Date('0001-01-01')
    let Ndate = (date - x) / (60*60*24*1000)
    return arr[Ndate%14]

}

function addWeek(obj) {
    let x = obj.date
    let res = new Date(x.getFullYear() , )
}


function isValid(date) {
    if (isNaN(date) || date === "") {
        return false
    }
    return true
}

function firstDayWeek(week, year) {
    let x = new Date(0,0,(week*7)-6)
    x.setFullYear(year)
    if (x.getDay != 1 || x.getDate != 1) {
        x.setDate(x.getDate()-1)
    }
    let month = x.getMonth()
    let day = x.getDate()
}

function isFriday(date) {
    return (date.getDay() == 5) 
}
function isLeapYear(date) {
    let x = date.getFullYear()
    return ((x%4 === 0 && x %100 !== 0) || x%400 ===0 )
    
}

function isLeapYear(date) {
    let x = date.getFullYear()
    return ((x%4 === 0 && x %100 !== 0) || x%400 ===0 )
}
function isLastDayOfMonth(date) {
    let x = date.getDate()
    let y = date.getMonth()+1
    if ([1,3,5,7,8,10,12].includes(y) && x === 31) {
        return true
    }
    if ([4,6,9,11].includes(y) && x === 30) {
        return true
    }
    if (y === 2 && isLeapYear(date) && x === 29) {
        return true
    }
    if (y === 2 && !isLeapYear(date) && x === 28) {
        return true
    }
    return false
}


function countLeapYears(date) {
    let x = date.getFullYear()
    if (x< 4) return 0
    return Math.floor(x/4) - Math.floor(x / 100) + Math.floor(x /400)
}


function invert(obj) {
    let nobj = {}
    for (let key in obj) {
        if (Object.hasOwn(obj,key))
        nobj[obj[key]] = key
    }
}

function pick(obj,arr) {
    if (typeof arr === "string") {
        arr = [arr]
    }
    let nobj = {}
    for (let key in obj) {
        if (arr.includes(key) && Object.hasOwn(obj,key))
        nobj[key] = obj[key]
    }
}


function fusion(...obj) {
    
}




console.log(addWeek(new Date('0001-01-02')));
