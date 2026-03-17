// 1. Check whether a string is a palindrome (ignore spaces and case).
function isPalindrome(str) {
    let clean = str.toLowerCase().replace(/\s/g, "");
    let reversed = clean.split("").reverse().join("");
    return clean === reversed;
}

console.log(isPalindrome("Never Odd Or Even")); 
// 2. Count the frequency of each character in a string.
function charFrequency(str) {
    let freq = {};

    for (let ch of str) {
        freq[ch] = (freq[ch] || 0) + 1;
    }

    return freq;
}

console.log(charFrequency("hello"));
// 3. Find the first non-repeating character in a string.
function firstNonRepeating(str) {
    let freq = {};

    for (let ch of str)
        freq[ch] = (freq[ch] || 0) + 1;

    for (let ch of str)
        if (freq[ch] === 1) return ch;

    return null;
}

console.log(firstNonRepeating("aabbcdde"));
// 4. Remove duplicate characters from a string.
function removeDuplicates(str) {
    return [...new Set(str)].join("");
}

console.log(removeDuplicates("programming"));
// 5. Check whether two strings are anagrams.
function areAnagrams(str1, str2) {
    let clean = s => s.toLowerCase().replace(/\s/g,"").split("").sort().join("");
    return clean(str1) === clean(str2);
}

console.log(areAnagrams("listen", "silent")); 
// 6. Capitalize the first letter of each word in a sentence.
function capitalizeWords(sentence) {
    return sentence
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}

console.log(capitalizeWords("hello world javascript"));
// 7. Find the longest word in a sentence.
function longestWord(sentence) {
    let words = sentence.split(" ");
    let longest = "";

    for (let word of words) {
        if (word.length > longest.length)
            longest = word;
    }

    return longest;
}

console.log(longestWord("I love learning JavaScript"));
// 8. Replace all occurrences of a substring without using .replaceAll().
function replaceAllCustom(str, target, replacement) {
    return str.split(target).join(replacement);
}

console.log(replaceAllCustom("apple apple apple", "apple", "orange"));
// 9. Compress a string using character counts (e.g., "aaabbc" → "a3b2c1").
function compressString(str) {
    let result = "";
    let count = 1;

    for (let i = 0; i < str.length; i++) {
        if (str[i] === str[i + 1]) {
            count++;
        } else {
            result += str[i] + count;
            count = 1;
        }
    }
    return result;
}

console.log(compressString("aaabbc")); 
// 10. Find all substrings of a given string.
function allSubstrings(str) {
    let result = [];

    for (let i = 0; i < str.length; i++) {
        for (let j = i + 1; j <= str.length; j++) {
            result.push(str.substring(i, j));
        }
    }
    return result;
}

console.log(allSubstrings("abc"));