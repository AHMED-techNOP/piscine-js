function countLeapYears(date) {
    const year = date.getFullYear();
    if (year < 4) return 0
    return Math.floor(year / 4) - Math.floor(year / 100) + Math.floor(year / 400) -1;
}

