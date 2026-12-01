
function getMonthName(monthName) {
    if (monthName === 1){
        return "January";
    }
    else if(monthName === 2){
        return "February";
    }
    else if(monthName === 3){
        return "March";
    }
    else if(monthName === 4){
        return "April";
    }
    else if(monthName === 5){
        return "May";
    }
    else if(monthName === 6){
        return "June";
    }
    else if(monthName === 7){
        return "July";
    }
    else if(monthName === 8){
        return "August";
    }
    else if(monthName === 9){
        return "September";
    }
    else if(monthName === 10){
        return "October";
    }
    else if(monthName === 11){
        return "November";
    }
    else if(monthName === 12){
        return "December";
    }
    else
        return "Invalid Month";
}
module.exports = getMonthName;