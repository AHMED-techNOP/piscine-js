function firstDayWeek(week, year) {
    let NDate = new Date(0,0,((week*7)-6))
    NDate.setFullYear(year)
    while (NDate.getDay() != 1 && NDate.getDate() != 1) {
        NDate.setDate(NDate.getDate()-1)
    }
    return NDate
}
// console.log(firstDayWeek(1, '1000'));
