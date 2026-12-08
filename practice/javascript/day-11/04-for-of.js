const products = [
    {
        id: "P001",
        name: "Business Card",
        price: 2500,
        isActive: true
    },
    {
        id: "P002",
        name: "Flyer",
        price: 1500,
        isActive: true
    },
    {
        id: "P003",
        name: "Poster",
        price: 3000,
        isActive: false
    }
];

for (const product of products) {
    console.log("Product:", product.name);
    console.log("Price:", product.price);
    console.log("Active:", product.isActive);
    console.log("----------------");
}

// Display only active products.
for (const product of products){
    if (product.isActive === true){
        console.log(product.name)
    }
}


// Display products with a price greater than 2000.
for (const product of products) {
    if(product.price > 2000){
        console.log(product.name)
    }
}


// Calculate the total price of all products.
let total = 0
for (const product of products) {
    total += product.price;
}
console.log(`Total price of all products is ${total}`)


// Count how many products are inactive.
let inactiveCount = 0;
for (const product of products) {
    if(!product.isActive){
        inactiveCount++
    }
}
console.log(`Inactive products: ${inactiveCount}`)
