
// ch71
function isArray(obj) {
    return Array.isArray(obj);
}
console.log("Is Array:", isArray([1,2,3]));

// ch72
function emptyArray(arr) {
    arr.length = 0;
    return arr;
}
let arr72 = [1,2,3];
console.log("Empty Array:", emptyArray(arr72));

// ch73
function addToStart(arr, element) {
    arr.unshift(element);
    return arr;
}
console.log("Add to Start:", addToStart([2,3,4], 1));

// ch74
function removeDuplicates(arr) {
    return [...new Set(arr)];
}
console.log("Remove Duplicates:", removeDuplicates([1,2,2,3,3,4]));

// ch75
function mergeUnique(arr1, arr2) {
    return [...new Set([...arr1, ...arr2])];
}
console.log("Merge & Remove Duplicates:", mergeUnique([1,2,3],[2,3,4]));

// ch76
function sortByProperty(arr, prop) {
    return arr.sort((a,b) => (a[prop] > b[prop] ? 1 : -1));
}
console.log("Sorted by Property:", sortByProperty([{name:'Bob'},{name:'Alice'},{name:'Charlie'}],'name'));

// ch77
function create2DArray(rows, cols, fillValue = 0) {
    return Array.from({length: rows}, () => Array(cols).fill(fillValue));
}
console.log("2D Array:", create2DArray(3,3,0));

// ch78
function extractProperty(arr, prop) {
    return arr.map(obj => obj[prop]);
}
console.log("Extract Property:", extractProperty([{a:1},{a:2},{a:3}],'a'));

// ch79
function compareArrays(arr1, arr2) {
    if (arr1.length !== arr2.length) return false;
    return arr1.every((val, index) => val === arr2[index]);
}
console.log("Compare Arrays:", compareArrays([1,2,3],[1,2,3]));

// ch80
function randomItem(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}
console.log("Random Item:", randomItem([1,2,3,4,5]));
