// ch1
console.log("Hello, World!");

// ch2
function addNumbers(a, b) {
    return a + b;
}
console.log("Sum:", addNumbers(5, 3));

// ch3
function squareRoot(num) {
    return Math.sqrt(num);
}
console.log("Square Root:", squareRoot(16));

// ch4
function triangleArea(base, height) {
    return (base * height) / 2;
}
console.log("Triangle Area:", triangleArea(10, 5));

// ch5
let x = 5, y = 10;
[x, y] = [y, x];
console.log("Swapped values:", x, y);

// ch6
function solveQuadratic(a, b, c) {
    let discriminant = b * b - 4 * a * c;
    if (discriminant > 0) {
        let root1 = (-b + Math.sqrt(discriminant)) / (2 * a);
        let root2 = (-b - Math.sqrt(discriminant)) / (2 * a);
        return [root1, root2];
    } else if (discriminant === 0) {
        let root = -b / (2 * a);
        return [root];
    } else {
        return "No real roots";
    }
}
console.log("Quadratic Roots:", solveQuadratic(1, -3, 2));

// ch7
function kmToMiles(km) {
    return km * 0.621371;
}
console.log("Miles:", kmToMiles(5));

// ch8
function celsiusToFahrenheit(celsius) {
    return (celsius * 9/5) + 32;
}
console.log("Fahrenheit:", celsiusToFahrenheit(30));

// ch9
function random1to100() {
    return Math.floor(Math.random() * 100) + 1;
}
console.log("Random Number:", random1to100());

// ch10
function checkNumber(num) {
    if (num > 0) return "Positive";
    else if (num < 0) return "Negative";
    else return "Zero";
}
console.log("Number Status:", checkNumber(-5));
