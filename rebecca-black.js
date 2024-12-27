function isFriday(date) {
    if (date.getDay() === 5) {
        return true
    }
    return false
}

function isWeekend(date) {
    if (date.getDay() === 6 || date.getDay() === 0) {
        return true
    }
    return false
}

function isLeapYear(date) {
    if ((date.getFullYear() % 4 === 0 && date.getFullYear() % 100 !== 0) || date.getFullYear() % 400 === 0) {
        return true
    }
    return false
}

function isLastDayOfMonth(date) {
    if (([1, 3, 5, 7, 8, 10, 12].includes(date.getMonth() + 1) && date.getDate() === 31)) {
        return true
    }
    if (([4, 6, 9, 11].includes(date.getMonth() + 1) && date.getDate() === 30)) {
        return true
    }
    if (date.getMonth() + 1 === 2 && (date.getDate() === 28 || date.getDate() === 29)) {
        return true
    }
    return false
}


// x = new Date('1993-06-01')
// console.log(isLeapYear(new Date('2216-02-01')))