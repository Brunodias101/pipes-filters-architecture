function removeNumbersFilter(text) {
    return text.replace(/[0-9]/g, "");
}

module.exports = removeNumbersFilter