function sayHello(name) {
    return `Hello ${name}`;
}

console.log(sayHello("Nazbyike"));
console.log(sayHello("Akmat"));
console.log(sayHello("Nurel"));
console.log(sayHello("Umar"));

function twoSumNamber(a, b){
    return a + b;
}


console.log(twoSumNamber(10, 10));
console.log(twoSumNamber(20, 10));
console.log(twoSumNamber(30, 10));
console.log(twoSumNamber(40, 10));
console.log(twoSumNamber(50, 10));
console.log(twoSumNamber(60, 10));
console.log(twoSumNamber(70, 10));
console.log(twoSumNamber(80, 10));
console.log(twoSumNamber(90, 10));
console.log(twoSumNamber(100, 10));



function woSumNamber(a, b){
    return a - b;
}


console.log(woSumNamber(10, 15));
console.log(woSumNamber(20, 10));
console.log(woSumNamber(30, 10));
console.log(woSumNamber(40, 10));
console.log(woSumNamber(50, 10));
console.log(woSumNamber(60, 10));
console.log(woSumNamber(70, 10));
console.log(woSumNamber(80, 10));
console.log(woSumNamber(90, 10));
console.log(woSumNamber(100, 10));

function twoSumNambe(a, b){
    return a * b;
}


console.log(twoSumNambe(20, 10));
console.log(twoSumNambe(30, 10));
console.log(twoSumNambe(40, 10));
console.log(twoSumNambe(50, 10));
console.log(twoSumNambe(60, 10));
console.log(twoSumNambe(70, 10));
console.log(twoSumNambe(80, 10));
console.log(twoSumNambe(90, 10));
console.log(twoSumNambe(100, 10));
console.log(twoSumNambe(110, 10));


function twoumNambe(a, b){
    return a / b;
}


console.log(twoumNambe(20, 10));
console.log(twoumNambe(30, 10));
console.log(twoumNambe(40, 10));
console.log(twoumNambe(50, 10));
console.log(twoumNambe(60, 10));
console.log(twoumNambe(70, 10));
console.log(twoumNambe(80, 10));
console.log(twoumNambe(90, 10));
console.log(twoumNambe(100, 10));
console.log(twoumNambe(110, 10));



function sumArray(array){
    return array.reduce((acc, cur) => cur + acc, 0);
}

console.log(sumArray([1, 2, 3, 4, 5, 6, 7, 8, 9, 10,]))
console.log(sumArray([10, 20, 30, 40, 50, 60, 70, 80, 90, 100,]))

function calcalateAverage(arr){
    let sum = arr.reduce((acc, cur) => acc + cur, 0)

    return sum / arr.length;
}

let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

console.log(arr);
console.log(calcalateAverage([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]));


