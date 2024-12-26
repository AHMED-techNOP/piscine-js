function addWeek(date) {
    let arr = [
        "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday",
        "secondMonday", "secondTuesday", "secondWednesday", "secondThursday",
        "secondFriday", "secondSaturday", "secondSunday"
    ]

    let Fdate = new Date('0001-01-01')
    let Ddate = (date - Fdate)/(1000*60*60*24)
    
    return arr[Ddate%14]  
}

function timeTravel(obj) {
    let year = obj.date
    let res = new Date(year.getFullYear(),year.getMonth(),year.getDate(),obj.hour,obj.minute,obj.second)    
    return res
}
