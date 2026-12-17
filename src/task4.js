function twoSumm(nums, tsrget) {
    for (let i = 0; i < nums.length; i++) {
        for (let j = i; j < nums.length; j++) {
            if (nums[i] + nums[j] === target) {
                return [i, j];
            }
        }
    }
    return [];
}

const nums = [2,7,11,15]; 
const target = 9

const result = twoSumm(nums, target);
console.log(result)