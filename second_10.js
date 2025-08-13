// ch11
function isEvenOrOdd(num) {
    return num % 2 === 0 ? "Even" : "Odd";
}
console.log("Even/Odd:", isEvenOrOdd(7));

// ch12
function largestOfThree(a, b, c) {
    return Math.max(a, b, c);
}
console.log("Largest:", largestOfThree(5, 12, 9));

// ch13
function isPrime(num) {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}
console.log("Is Prime:", isPrime(7));

// ch14
function primesInRange(start, end) {
    let primes = [];
    for (let num = start; num <= end; num++) {
        if (isPrime(num)) primes.push(num);
    }
    return primes;
}
console.log("Primes:", primesInRange(10, 30));

// ch15
function factorial(n) {
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}
console.log("Factorial:", factorial(5));

// ch16
function multiplicationTable(num) {
    for (let i = 1; i <= 10; i++) {
        console.log(`${num} x ${i} = ${num * i}`);
    }
}
multiplicationTable(5);

// ch17
function fibonacci(n) {
    let sequence = [0, 1];
    for (let i = 2; i < n; i++) {
        sequence.push(sequence[i - 1] + sequence[i - 2]);
    }
    return sequence.slice(0, n);
}
console.log("Fibonacci:", fibonacci(10));

// ch18
function isArmstrong(num) {
    let digits = num.toString().split('');
    let power = digits.length;
    let sum = digits.reduce((acc, d) => acc + Math.pow(Number(d), power), 0);
    return sum === num;
}
console.log("Is Armstrong:", isArmstrong(153));

// ch19
function armstrongInRange(start, end) {
    let result = [];
    for (let i = start; i <= end; i++) {
        if (isArmstrong(i)) result.push(i);
    }
    return result;
}
console.log("Armstrong Numbers:", armstrongInRange(100, 999));

// ch20
function calculator(a, b, operator) {
    switch (operator) {
        case '+': return a + b;
        case '-': return a - b;
        case '*': return a * b;
        case '/': return b !== 0 ? a / b : "Error: Division by zero";
        default: return "Invalid operator";
    }
}
console.log("Calc:", calculator(10, 5, '*'));
