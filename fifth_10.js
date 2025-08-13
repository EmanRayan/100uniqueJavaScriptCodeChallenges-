// ch41
function removeProperty(obj, prop) {
    delete obj[prop];
    return obj;
}
console.log("Remove Property:", removeProperty({a: 1, b: 2}, 'b'));

// ch42
function startsAndEndsWith(str, start, end) {
    return str.startsWith(start) && str.endsWith(end);
}
console.log("Starts & Ends:", startsAndEndsWith("JavaScript", "J", "t"));

// ch43
function keyExists(obj, key) {
    return key in obj;
}
console.log("Key Exists:", keyExists({name: "Alice", age: 25}, "age"));

// ch44
function cloneObject(obj) {
    let method1 = {...obj}; // Spread
    let method2 = Object.assign({}, obj); // assign
    let method3 = JSON.parse(JSON.stringify(obj)); // deep clone
    return {method1, method2, method3};
}
console.log("Clone:", cloneObject({a: 1, b: 2}));

// ch45
function loopObject(obj) {
    for (let key in obj) {
        if (obj.hasOwnProperty(key)) {
            console.log(`${key}: ${obj[key]}`);
        }
    }
}
loopObject({name: "Alice", age: 25});

// ch46
function mergeObjects(obj1, obj2) {
    return {...obj1, ...obj2};
}
console.log("Merged:", mergeObjects({a: 1}, {b: 2}));

// ch47
function countKeys(obj) {
    return Object.keys(obj).length;
}
console.log("Key Count:", countKeys({a: 1, b: 2, c: 3}));

// ch48
function addKeyValue(obj, key, value) {
    obj[key] = value;
    return obj;
}
console.log("Add Key/Value:", addKeyValue({a: 1}, 'b', 2));

// ch49
function replaceAllOccurrences(str, search, replacement) {
    return str.split(search).join(replacement);
}
console.log("Replaced String:", replaceAllOccurrences("hello world world", "world", "JavaScript"));

// ch50
let multiline = `This is line one
This is line two
This is line three`;
console.log("Multiline String:\n", multiline);
