// ch21
function sumNaturalNumbers(n) {
    return (n * (n + 1)) / 2;
}
console.log("Sum of Natural Numbers:", sumNaturalNumbers(10));

// ch22
function sameLastDigit(a, b) {
    return (a % 10) === (b % 10);
}
console.log("Same Last Digit:", sameLastDigit(27, 57));

// ch23
function gcd(a, b) {
    while (b !== 0) {
        let temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}
console.log("GCD:", gcd(56, 98));

// ch24
function lcm(a, b) {
    return (a * b) / gcd(a, b);
}
console.log("LCM:", lcm(4, 5));

// ch25
function factors(num) {
    let result = [];
    for (let i = 1; i <= num; i++) {
        if (num % i === 0) result.push(i);
    }
    return result;
}
console.log("Factors:", factors(28));

// ch26
function sumNaturalRecursion(n) {
    if (n === 1) return 1;
    return n + sumNaturalRecursion(n - 1);
}
console.log("Sum Recursion:", sumNaturalRecursion(10));

// ch27
function guessNumber(userGuess) {
    let random = Math.floor(Math.random() * 100) + 1;
    return userGuess === random
        ? `Correct! Number was ${random}`
        : `Wrong! Number was ${random}`;
}
console.log(guessNumber(50));

// ch28
function shuffleDeck() {
    let suits = ['Hearts', 'Diamonds', 'Clubs', 'Spades'];
    let values = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
    let deck = [];

    for (let suit of suits) {
        for (let value of values) {
            deck.push(`${value} of ${suit}`);
        }
    }

    for (let i = deck.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
    }

    return deck;
}
console.log("Shuffled Deck:", shuffleDeck());

// ch29
function fibonacciRec(n) {
    if (n <= 1) return n;
    return fibonacciRec(n - 1) + fibonacciRec(n - 2);
}
function generateFibonacciRec(count) {
    let sequence = [];
    for (let i = 0; i < count; i++) {
        sequence.push(fibonacciRec(i));
    }
    return sequence;
}
console.log("Fibonacci Recursion:", generateFibonacciRec(10));

// ch30
function factorialRec(n) {
    if (n === 0) return 1;
    return n * factorialRec(n - 1);
}
console.log("Factorial Recursion:", factorialRec(5));
