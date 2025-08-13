// ch81
function intersection(arr1, arr2) {
    return arr1.filter(value => arr2.includes(value));
}
console.log("Intersection:", intersection([1,2,3], [2,3,4]));

// ch82
function chunkArray(arr, size) {
    let chunks = [];
    for (let i = 0; i < arr.length; i += size) {
        chunks.push(arr.slice(i, i + size));
    }
    return chunks;
}
console.log("Chunks:", chunkArray([1,2,3,4,5,6], 2));


// ch84
function getFileExtension(filename) {
    return filename.split('.').pop();
}
console.log("File Extension:", getFileExtension("document.pdf"));

// ch85
function isUndefinedOrNull(value) {
    return value === undefined || value === null;
}
console.log("Undefined or Null:", isUndefinedOrNull(null));

// ch86
function greet(name = "Guest") {
    return `Hello, ${name}!`;
}
console.log(greet());
console.log(greet("Alice"));

// ch87
function setOperations() {
    let setA = new Set([1,2,3]);
    let setB = new Set([3,4,5]);
    let union = new Set([...setA, ...setB]);
    let intersection = new Set([...setA].filter(x => setB.has(x)));
    let difference = new Set([...setA].filter(x => !setB.has(x)));
    return {union, intersection, difference};
}
console.log("Set Operations:", setOperations());

// ch88
function randomBetween(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
console.log("Random Between:", randomBetween(5, 10));

// ch89
console.log("Current URL:", window.location.href);

// ch90
function validateEmail(email) {
    let regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}
console.log("Valid Email:", validateEmail("test@example.com"));
