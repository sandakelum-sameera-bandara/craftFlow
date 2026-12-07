const products = [
    {
        id: "P001",
        name: "Business Card",
        category: "Printing",
        price: 2500,
        isActive: true
    },
    {
        id: "P002",
        name: "Flyer",
        category: "Designing",
        price: 1500,
        isActive: true
    },
    {
        id: "P003",
        name: "Poster",
        category: "Advertising",
        price: 3000,
        isActive: false
    },
    
];

console.log(products[0].name);

console.log(products[1].category);

products[2].price = 3500;
console.log(products[2]);

for(const product of products){
    console.log(product);
}

for (const product of products) {
    console.log(`ID: ${product.id}`);
    console.log(`Name: ${product.name}`);
    console.log(`Price: ${product.price}`);
}

const jsonData = JSON.stringify(products);
console.log(jsonData);

const parsedProduct = JSON.parse(jsonData);
console.log(parsedProduct);