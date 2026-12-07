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
    {
        id: "P004",
        name: "Banner",
        category: "Advertising",
        price: 2000,
        isActive: false
    },
    {
        id: "P005",
        name: "Brochure",
        category: "Printing",
        price: 3500,
        isActive: true
    },

];

products.forEach((product) => {
    console.log(product.name);
});

const names = products.map((product) => {
    return product.name;
});
console.log(names);

const activeProducts = products.filter((product) => {
    return product.isActive === true;
});
console.log(activeProducts);

const selectedProduct = products.find((product) => {
    return product.id === "P003";
});
console.log(selectedProduct);

const hasLargePrice = products.some((product) => {
    return product.price >= 3000;
});
console.log(hasLargePrice);

const allPricesValid = products.every((product) => {
    return product.price > 0;
})
console.log(allPricesValid);

const totalPrice = products.reduce((total,  product) => {
    return total + product.price;
}, 0);
console.log(totalPrice);