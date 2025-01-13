function matchCron(str , date) {
    let x = str.split(' ')
    console.log(x);
     
    if ((date.getMinutes() == x[0] || x[0] == "*") && (date.getHours() == x[1] || x[1] == "*") && (date.getDate() == x[2] || x[2] == "*") && (date.getMonth()+1 == x[3] || x[3] == "*")  && (date.getDay() == x[4] || x[4] == "*") ) {
        return true
    }
    return false
}
