function reverseString(value) {
  if (typeof value !== "string") {
    throw new TypeError("Input must be a string");
  }

  return Array.from(value).reverse().join("");
}

module.exports = reverseString;
module.exports.reverseString = reverseString;

if (require.main === module) {
  console.log(reverseString(process.argv.slice(2).join(" ")));
}
