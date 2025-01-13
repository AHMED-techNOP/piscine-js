function dayOfTheYear(date) {

  
    if (date.getMonth() === 11 && date.getDate() === 31) { // Month is 0-based (January is 0)
        return 1;
    }
    if (date.getFullYear() < 100) {
        date = new Date(1000, date.getMonth() , date.getDate())
    }
    const startOfYear = new Date(date.getFullYear(), 0, 1)
    
    const diffInMilliseconds = date - startOfYear
    const millisecondsInDay = 24 * 60 * 60 * 1000
    return Math.floor(diffInMilliseconds / millisecondsInDay) + 2
}
console.log(dayOfTheYear(new Date('0001-01-30')) );
