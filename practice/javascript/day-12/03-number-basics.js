console.log(parseInt("500"));
console.log(parseFloat("125.75"));
console.log(Number.isNaN(Number("hello")));
console.log(Math.round(45.7));
console.log(Math.floor(45.9));
console.log(Math.ceil(45.1));

const prices = [100, 250, 75, 500, 350]

console.log(Math.max(...prices));
console.log(Math.min(...prices));

const discount = 5000 * (10/100);
console.log(`Discount is ${discount}`);

console.log(Math.random() * 100);
