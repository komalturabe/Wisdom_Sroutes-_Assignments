function firstWord(value) {
  if (typeof value !== "string") {
    throw new TypeError("Input must be a string");
  }

  return value.trim().split(/\s+/)[0] || "";
}

module.exports = firstWord;
module.exports.firstWord = firstWord;

if (require.main === module) {
  console.log(firstWord(process.argv.slice(2).join(" ")));
}
