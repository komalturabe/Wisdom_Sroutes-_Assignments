function removeSpecialCharacters(value) {
  if (typeof value !== "string") {
    throw new TypeError("Input must be a string");
  }

  return value.replace(/[^a-z0-9\s]/gi, "");
}

module.exports = removeSpecialCharacters;
module.exports.removeSpecialCharacters = removeSpecialCharacters;

if (require.main === module) {
  console.log(removeSpecialCharacters(process.argv.slice(2).join(" ")));
}
