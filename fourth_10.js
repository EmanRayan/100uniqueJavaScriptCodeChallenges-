// ch31
function decimalToBinary(num) {
    return num.toString(2);
}
console.log("Binary:", decimalToBinary(10));

// ch32
function asciiValue(char) {
    return char.charCodeAt(0);
}
console.log("ASCII:", asciiValue('A'));

// ch33
function isPalindrome(str) {
    let clean = str.toLowerCase().replace(/[^a-z0-9]/g, '');
    return clean === clean.split('').reverse().join('');
}
console.log("Is Palindrome:", isPalindrome("Madam"));

// ch34
function sortWords(sentence) {
    return sentence.split(' ').sort().join(' ');
}
console.log("Sorted Words:", sortWords("banana apple cherry"));

// ch35
function replaceChar(str, oldChar, newChar) {
    return str.split(oldChar).join(newChar);
}
console.log("Replaced:", replaceChar("hello world", "o", "0"));

// ch36
function reverseString(str) {
    let reversed = '';
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return reversed;
}
console.log("Reversed String:", reverseString("hello"));

// ch37
let obj1 = { name: "Alice", age: 25 };
function Person(name, age) {
    this.name = name;
    this.age = age;
}
let obj2 = new Person("Bob", 30);
let proto = { greet() { return "Hello"; } };
let obj3 = Object.create(proto);
obj3.name = "Charlie";
obj3.age = 35;
console.log("Objects:", obj1, obj2, obj3);

// ch38
function charCount(str, char) {
    return str.split('').filter(c => c === char).length;
}
console.log("Char Count:", charCount("hello world", "l"));

// ch39
function capitalizeFirstLetter(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}
console.log("Capitalized:", capitalizeFirstLetter("hello world"));

// ch40
function countVowels(str) {
    let vowels = 'aeiou';
    return str.toLowerCase().split('').filter(c => vowels.includes(c)).length;
}
console.log("Vowel Count:", countVowels("JavaScript"));
