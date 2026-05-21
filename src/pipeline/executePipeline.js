const trimFilter = require("../filters/trimFilter")
const upperCaseFilter = require("../filters/upperCaseFilter")
const replaceSpaceFilter = require("../filters/replaceSpaceFilter")
const removeNumbersFilter = require("../filters/removeNumbersFilter")

function executePipeline(text) {
  let result = text

  console.log("Texto original:")
  console.log(result)

  result = trimFilter(result)
  console.log("\nApós Trim Filter:")
  console.log(result)

  result = upperCaseFilter(result)
  console.log("\nApós UpperCase Filter:")
  console.log(result)

  result = replaceSpaceFilter(result)
  console.log("\nApós Replace Space Filter:")
  console.log(result)

  result = removeNumbersFilter(result)
  console.log("\nApós Remove Numbers Filter:")
  console.log(result)

  return result
}

module.exports = executePipeline