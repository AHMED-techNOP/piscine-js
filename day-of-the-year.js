function dayOfTheYear(date) {
    const startOfYear = new Date(date.getFullYear(), 0, 1)
    const diffInMilliseconds = date - startOfYear
    const millisecondsInDay = 24 * 60 * 60 * 1000
    return Math.floor(diffInMilliseconds / millisecondsInDay) + 1
}
