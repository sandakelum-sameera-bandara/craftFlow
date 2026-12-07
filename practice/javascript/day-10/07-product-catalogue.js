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
        category: "Printing",
        price: 1500,
        isActive: true
    },
    {
        id: "P003",
        name: "Poster",
        category: "Printing",
        price: 3000,
        isActive: false
    },
    {
        id: "P004",
        name: "Logo Design",
        category: "Designing",
        price: 5000,
        isActive: true
    }
];

const totalProducts = products.reduce((total) => {
    return total + 1;
}, 0);
console.log(totalProducts);

products.forEach((product) => {
    console.log(product.name);
});

const activeProducts = products.filter((product) => {
    return product.isActive === true;
});
console.log(activeProducts);

const selectedProduct = products.find((product) => {
    return product.id === "P003";
});
console.log(selectedProduct);

const names = products.map((product) => {
    return product.name;
});
console.log(names);