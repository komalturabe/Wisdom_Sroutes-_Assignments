function replaceSpaces(value, replacement = "-") {
  if (typeof value !== "string") {
    throw new TypeError("Input must be a string");
  }
  if (typeof replacement !== "string") {
    throw new TypeError("Replacement must be a string");
  }

  return value.replace(/\s+/g, replacement);
}

module.exports = replaceSpaces;
module.exports.replaceSpaces = replaceSpaces;

if (require.main === module) {
  const replacement = process.argv[3] === undefined ? "-" : process.argv[3];
  console.log(replaceSpaces(process.argv[2] || "", replacement));
}
