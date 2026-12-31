function hasSameFirstAndLast(value) {
  if (typeof value !== "string") {
    throw new TypeError("Input must be a string");
  }

  const trimmed = value.trim();
  if (trimmed.length === 0) {
    return false;
  }

  return trimmed[0].toLowerCase() === trimmed[trimmed.length - 1].toLowerCase();
}

module.exports = hasSameFirstAndLast;
module.exports.hasSameFirstAndLast = hasSameFirstAndLast;
module.exports.checkFirstLast = hasSameFirstAndLast;

if (require.main === module) {
  console.log(hasSameFirstAndLast(process.argv.slice(2).join(" ")) ? "true" : "false");
}
