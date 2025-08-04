const sum = (arr) => {
    let total = 0
    for (num of arr) total = num % 2 == 0 ? total + num : total
    return total
}
console.log(sum([1, 2, 3, 4, 5, 6]))