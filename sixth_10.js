// ch51
function formatCurrency(amount, currency = "USD") {
    return amount.toLocaleString('en-US', { style: 'currency', currency });
}
console.log("Currency:", formatCurrency(1234.56));

// ch52
function randomString(length) {
    let chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}
console.log("Random String:", randomString(8));

// ch53
function startsWith(str, prefix) {
    return str.startsWith(prefix);
}
console.log("Starts With:", startsWith("JavaScript", "Java"));

// ch54
function trimString(str) {
    return str.trim();
}
console.log("Trimmed:", trimString("   hello world   "));

// ch55
function objectToString(obj) {
    return JSON.stringify(obj);
}
console.log("Object to String:", objectToString({a: 1, b: 2}));

// ch56
function containsSubstring(str, sub) {
    return str.includes(sub);
}
console.log("Contains:", containsSubstring("hello world", "world"));

// ch57
function compareStrings(str1, str2) {
    return str1 === str2;
}
console.log("Strings Equal:", compareStrings("test", "test"));

// ch58
function encodeBase64(str) {
    return btoa(str);
}
console.log("Base64 Encoded:", encodeBase64("hello"));

// ch59
function replaceCharAll(str, char, replacement) {
    return str.split(char).join(replacement);
}
console.log("Replaced Char:", replaceCharAll("banana", "a", "o"));

// ch60
function replaceLineBreaks(str) {
    return str.replace(/\n/g, "<br>");
}
console.log("Line Breaks Replaced:", replaceLineBreaks("Hello\nWorld"));
