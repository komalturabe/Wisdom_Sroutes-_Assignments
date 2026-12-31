# JavaScript String Assignments

Ten small JavaScript exercises. Each file can be run directly with Node.js or imported into another script.

## Assignments

| File | Export | Behavior |
|---|---|---|
| `Assignment1_CountVowels.js` | `countVowels(value)` | Counts `a`, `e`, `i`, `o`, and `u`, ignoring case |
| `Assignment2_Palindrome.js` | `isPalindrome(value)` | Checks a string after removing non-alphanumeric characters |
| `Assignment3_FirstWord.js` | `firstWord(value)` | Returns the first whitespace-separated word |
| `Assignment4_ReplaceSpaces.js` | `replaceSpaces(value, replacement = "-")` | Replaces each whitespace run with a replacement |
| `Assignment5_SplitString.js` | `splitString(value, separator = " ")` | Splits a string using a string or regular expression |
| `Assignment6_CapitalizeWords.js` | `capitalizeWords(value)` | Capitalizes the first letter of every word |
| `Assignment7_ReverseString.js` | `reverseString(value)` | Reverses a string by Unicode code point |
| `Assignment8_CountCharacter.js` | `countCharacter(value, character, caseSensitive = true)` | Counts a character; case sensitivity is configurable |
| `Assignment9_RemoveSpecialCharacters.js` | `removeSpecialCharacters(value)` | Keeps letters, digits, and whitespace |
| `Assignment10_CheckFirstLast.js` | `hasSameFirstAndLast(value)` | Checks whether the first and last characters match, ignoring case |

## Run an assignment

```powershell
node .\Assignment1_CountVowels.js "hello world"
node .\Assignment8_CountCharacter.js "Banana" "a"
node .\Assignment4_ReplaceSpaces.js "hello world" "_"
```

## Import an assignment

```js
const countVowels = require("./Assignment1_CountVowels.js");
console.log(countVowels("hello"));
```
