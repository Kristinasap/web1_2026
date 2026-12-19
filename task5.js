function LongestCommonSuffix(strs) {
    if (strs.length === 0) {
        return "";
    }
    let suffix = strs[0];

    for (let i = 1; i <strs.length; i++) {
        while (!strs[i].endsWith(suffix)) {
            suffix = suffix.slice(1);

            if (suffix.length < 2) {
                return ""
            }
        }
    }
    return suffix.length >= 2 ? suffix : "";
}

const result1 = LongestCommonSuffix(
    ["цветок", "поток", "хлопок"]
);
console.log(result1);

const result2 = LongestCommonSuffix(
    ["собака", "гоночная машина", "машина"]
);
console.log(result2);