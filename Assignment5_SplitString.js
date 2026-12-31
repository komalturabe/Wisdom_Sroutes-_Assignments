function splitString(value, separator = " ") {
  if (typeof value !== "string") {
    throw new TypeError("Input must be a string");
  }
  if (typeof separator !== "string" && !(separator instanceof RegExp)) {
    throw new TypeError("Separator must be a string or regular expression");
  }

  return value.split(separator);
}

module.exports = splitString;
module.exports.splitString = splitString;

if (require.main === module) {
  console.log(JSON.stringify(splitString(process.argv[2] || "", process.argv[3] || " ")));
}
