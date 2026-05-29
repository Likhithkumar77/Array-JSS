//some():
//
let numbers = [10, 20, 30, 40];
let result = numbers.some(function(num) {
    return num > 25;
});
console.log(result);

//
let names = ["Alex","Jhon","Leo","Rio"]
let result1 = names.some((n,i,arr)=>{
    console.log(n,i,arr)
    return names.length>5
})
console.log(result1);

let result2 = numbers.some((n,i,arr)=>{
    return i.length>2
})
console.log(result2);

//every():
//Check if all numbers are positive
let num = [10, 20, 30, 40, 50]
let res = num.every(function(num) {
    return num>0
})
console.log(res)

//When one value fails
let num1 = [10, 20, 30, -5, 40]
let res1 = num1.every(function(num1){
    return num<= 0
})
console.log(res1)

//Sort():
//Sort Numbers in Ascending Order:
let numbers1 = [10, 3, 15, 40]
let res2 = numbers1.sort(function(a,b){
    return a - b
})
console.log(res2)

//Sort Numbers in Descending Order:
let numbers2 = [10, 40, 3, 15]
let res3 = numbers2.sort(function(a,b){
    return b - a
})
console.log(res3)

//Sort Names Alphabetically
let name = ["Indo","Spice","Air", "Ethi"]
name.sort()
console.log(name)

//Map():
//multiply every number by 2
let numb = [1, 2, 3, 4, 5]
let doubled = numb.map(function(a,b){
    return a*2
})
console.log(doubled)

//Convert Names to Uppercase
let namess = ["john", "alice", "mike"]
let Uppernamess = namess.map(namess => namess.toUpperCase())
console.log(Uppernamess)


//filter():
//Even Numbers
let numbers11 = [1, 2, 3, 4, 5, 6];
let evenNumbers = numbers11.filter(function(num) {
    return num % 2 === 0;
});
console.log("Original Array:");
console.log(numbers11);
console.log("Even Numbers:");
console.log(evenNumbers);

//
let words = ["apple", "banana", "cat", "elephant", "dog"];
let longWords = words.filter(word => word.length > 5);
console.log(longWords);


//Reduce():
//find Sum
let numbe = [1, 2, 3, 4, 5];
let total = numbe.reduce(function(sum, num) {
    return sum + num;
}, 0);
console.log("Original Array:");
console.log(numbers);
console.log("Total Sum:");
console.log(total);

//Multiply Numbers:
let numberse = [1, 2, 3, 4];
let product = numberse.reduce((result, num) => result * num, 1);
console.log(product);

//Find the largest number
let numberss = [45, 12, 89, 32, 67];
let largest = numberss.reduce(function(max, num) {
    if (num > max) {
        return num;
    } else {
        return max;
    }
});
console.log("Original Array:");
console.log(numbers);
console.log("Largest Number:");
console.log(largest);