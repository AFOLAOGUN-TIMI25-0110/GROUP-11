
function getMonthName(month) {
    if (month >= 1 && month <= 12) {
        const months = [
            "January",
            "February",
            "March",
            "April",
            "May",
            "June",
            "July",
            "August",
            "September",
            "October",
            "November",
            "December"
        ];

        return months[month - 1];
    } else {
        return "Invalid Month";
    }
}

module.exports = getMonthName;