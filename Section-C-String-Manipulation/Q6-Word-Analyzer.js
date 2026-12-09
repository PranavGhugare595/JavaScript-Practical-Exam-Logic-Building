
// Q6: Word Analyzer

let sentence = prompt("Enter a sentence:");

// Initialize counters
let charCount = 0;
let vowelCount = 0;
let consonantCount = 0;
let spaceCount = 0;

let reverse = "";

// Count characters, vowels, consonants and spaces
for (let i = 0; i < sentence.length; i++) {

    let ch = sentence[i];

    // Count spaces
    if (ch === " ") {
        spaceCount++;
    }
    else {
        charCount++;
    }

    // Check vowels
    if (
        ch === "a" || ch === "e" || ch === "i" ||
        ch === "o" || ch === "u" ||
        ch === "A" || ch === "E" || ch === "I" ||
        ch === "O" || ch === "U"
    ) {
        vowelCount++;
    }

    // Check consonants (English alphabets only)
    else if (
        (ch >= "a" && ch <= "z") ||
        (ch >= "A" && ch <= "Z")
    ) {
        consonantCount++;
    }
}

// Reverse the sentence
for (let i = sentence.length - 1; i >= 0; i--) {
    reverse = reverse + sentence[i];
}

// Find the longest word
let longestWord = "";
let currentWord = "";

for (let i = 0; i <= sentence.length; i++) {

    if (i < sentence.length && sentence[i] !== " ") {
        currentWord = currentWord + sentence[i];
    }
    else {
        if (currentWord.length > longestWord.length) {
            longestWord = currentWord;
        }

        currentWord = "";
    }
}

// Display results
console.log("===== WORD ANALYZER =====");
console.log("Total Characters (excluding spaces):", charCount);
console.log("Number of Vowels:", vowelCount);
console.log("Number of Consonants:", consonantCount);
console.log("Number of Spaces:", spaceCount);
console.log("Reverse Sentence:", reverse);
console.log("Longest Word:", longestWord);
