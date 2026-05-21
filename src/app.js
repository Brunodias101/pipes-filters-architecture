const executePipeline = require("./pipeline/executePipeline")

const input = "   Bruno123 Dias456   "

const result = executePipeline(input)

console.log("\nResultado Final:")
console.log(result)