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

function findProductById(products, productId){
    const selectedProduct = products.find((product) => {
        return product.id === productId;
    });
    return selectedProduct;
}

console.log(findProductById(products, "P001"));
console.log(findProductById(products, "P004"));
console.log(findProductById(products, "P999"));

function getActiveProducts(products) {
    const activeProducts = products.filter((product) => {
        return product.isActive === true;
    });
    return activeProducts;
}

console.log(getActiveProductss(products));