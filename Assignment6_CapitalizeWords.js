function capitalizeWords(value) {
  if (typeof value !== "string") {
    throw new TypeError("Input must be a string");
  }

  return value.toLowerCase().replace(/\b[a-z]/g, (letter) => letter.toUpperCase());
}

module.exports = capitalizeWords;
module.exports.capitalizeWords = capitalizeWords;

if (require.main === module) {
  console.log(capitalizeWords(process.argv.slice(2).join(" ")));
}
