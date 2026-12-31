function countVowels(value) {
  if (typeof value !== "string") {
    throw new TypeError("Input must be a string");
  }

  return (value.match(/[aeiou]/gi) || []).length;
}

module.exports = countVowels;
module.exports.countVowels = countVowels;

if (require.main === module) {
  console.log(countVowels(process.argv.slice(2).join(" ")));
}
