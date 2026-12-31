function countCharacter(value, character, caseSensitive = true) {
  if (typeof value !== "string") {
    throw new TypeError("Input must be a string");
  }
  if (typeof character !== "string" || character.length !== 1) {
    throw new TypeError("Character must be a single-character string");
  }

  if (caseSensitive) {
    return Array.from(value).filter((letter) => letter === character).length;
  }

  const needle = character.toLowerCase();
  return Array.from(value).filter((letter) => letter.toLowerCase() === needle).length;
}

module.exports = countCharacter;
module.exports.countCharacter = countCharacter;

if (require.main === module) {
  console.log(countCharacter(process.argv[2] || "", process.argv[3] || ""));
}
