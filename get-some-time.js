function firstDayWeek(week, year) {
    let NDate = new Date(0,0,((week*7)-6))
    NDate.setFullYear(year)
    while (NDate.getDay() != 1 && NDate.getDate() != 1) {
        NDate.setDate(NDate.getDate()-1)
    }
    let month = NDate.getMonth()+1
    let day = NDate.getDate()
    month = add(month)
    day = add(day)
    return day + "-" + month + "-" + year
}
function add(n) {
    if (n < 10) {
        n = "0"+n
    }
    return n
}

// console.log(firstDayWeek(1, '1000'));
