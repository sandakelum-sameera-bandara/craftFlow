const products = [ "Business Card", "Flyer", "Poster", "Banner", "Brochure"];

for (let i = 0; i < products.length; i++){
    console.log(products[i]);
}

// Exercise 1
for (let i = 1; i <= 20 ; i++){
    console.log(i)
}

// Exercise 2
for (let i = 2; i <= 20; i += 2){
    console.log(i);
}

// Exercise 3
for (let i = 0; i < products.length; i++){
    console.log(products[i]);
}

// Exercise 4
const prices = [2500, 1500, 3000, 5000, 4500];

let total1 = 0;
for (let i = 0; i < products.length; i++){
    total += prices[i];
}
console.log(total);

