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


//while loop practices
//1
let numbers = 10;

while (number > 0){
    console.log(number);
    number--;
}

//2
let number = 1;
let total = 0;

while(number <= 10){
    total += number;
    number++;
}
console.log(total)

//3
const quotationRequests = [
  { id: "QT-101", client: "Acme Corp", amount: 1500 },
  { id: "QT-102", client: "Globex Inc", amount: 3200 },
  { id: "QT-103", client: "Initech", amount: 850 }
];

let count = 0;

while (count < 3){
    const currentQuote = quotationRequests[count]

    console.log(`Processing request #${count + 1}: ${currentQuote.id} for ${currentQuote.client} Rs.${currentQuote.amount}...`);
    count++;
}
console.log("All 3 quotation reaquest have been processed.")