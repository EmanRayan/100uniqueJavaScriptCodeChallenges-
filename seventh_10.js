// ch61
function displayDateTime() {
    console.log(new Date().toString());
}
displayDateTime();

// ch62
function isLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}
console.log("Leap Year:", isLeapYear(2024));

// ch63
function formatDate(date) {
    let mm = String(date.getMonth() + 1).padStart(2, '0');
    let dd = String(date.getDate()).padStart(2, '0');
    let yyyy = date.getFullYear();
    return `${mm}/${dd}/${yyyy}`;
}
console.log("Formatted Date:", formatDate(new Date()));

// ch64
console.log("Current Date:", new Date().toDateString());

// ch65
function compareDates(date1, date2) {
    if (date1.getTime() === date2.getTime()) return "Equal";
    return date1 > date2 ? "Date1 is after Date2" : "Date1 is before Date2";
}
console.log(compareDates(new Date('2024-01-01'), new Date('2023-12-31')));

// ch66
function countdown(seconds) {
    let timer = setInterval(() => {
        console.log(`Remaining: ${seconds}s`);
        seconds--;
        if (seconds < 0) {
            clearInterval(timer);
            console.log("Time's up!");
        }
    }, 1000);
}

// ch67
function removeItem(arr, item) {
    return arr.filter(i => i !== item);
}
console.log("Remove Item:", removeItem([1, 2, 3, 2], 2));

// ch68
function arrayContains(arr, value) {
    return arr.includes(value);
}
console.log("Array Contains:", arrayContains([1, 2, 3], 2));

// ch69
function insertItem(arr, index, item) {
    arr.splice(index, 0, item);
    return arr;
}
console.log("Insert Item:", insertItem([1, 2, 4], 2, 3));

// ch70
function appendObject(arr, obj) {
    arr.push(obj);
    return arr;
}
console.log("Append Object:", appendObject([{a: 1}], {b: 2}));
