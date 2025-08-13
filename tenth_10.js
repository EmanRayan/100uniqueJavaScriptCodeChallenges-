// ch91
function isFunction(variable) {
    return typeof variable === 'function';
}
console.log("Is Function:", isFunction(function(){}));

// ch92
const PI = 3.14159;
const GRAVITY = 9.8;
console.log("Constants:", PI, GRAVITY);

// ch93
function greetTimeout(name) {
    setTimeout((n) => console.log(`Hello, ${n}!`), 1000, name);
}
greetTimeout("Alice");

// ch94
function generateRange(start, end) {
    let range = [];
    if (typeof start === 'number' && typeof end === 'number') {
        for (let i = start; i <= end; i++) range.push(i);
    } else if (typeof start === 'string' && typeof end === 'string') {
        for (let i = start.charCodeAt(0); i <= end.charCodeAt(0); i++) {
            range.push(String.fromCharCode(i));
        }
    }
    return range;
}
console.log("Range Numbers:", generateRange(1,5));
console.log("Range Letters:", generateRange('A','E'));

// ch95
function overloaded() {
    if (arguments.length === 1) return arguments[0] * 2;
    if (arguments.length === 2) return arguments[0] + arguments[1];
    return null;
}
console.log("Overload 1 arg:", overloaded(5));
console.log("Overload 2 args:", overloaded(3,4));

// ch96
class Stack {
    constructor() { this.items = []; }
    push(item) { this.items.push(item); }
    pop() { return this.items.pop(); }
    peek() { return this.items[this.items.length-1]; }
}
let stack = new Stack();
stack.push(1); stack.push(2);
console.log("Stack Peek:", stack.peek());
console.log("Stack Pop:", stack.pop());

// ch97
class Queue {
    constructor() { this.items = []; }
    enqueue(item) { this.items.push(item); }
    dequeue() { return this.items.shift(); }
    peek() { return this.items[0]; }
}
let queue = new Queue();
queue.enqueue(1); queue.enqueue(2);
console.log("Queue Peek:", queue.peek());
console.log("Queue Dequeue:", queue.dequeue());

// ch98
function checkNumberType(num) {
    return Number.isInteger(num) ? "Integer" : "Float";
}
console.log("Number Type:", checkNumberType(4.5));
console.log("Number Type:", checkNumberType(10));

// ch99
function callFunction(func) {
    return func();
}
console.log("Call Function:", callFunction(() => "Hello!"));

// ch100
function getImageDimensions(img) {
    return { width: img.width, height: img.height };
}
