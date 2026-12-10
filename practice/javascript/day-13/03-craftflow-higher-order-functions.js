const products = [
    {
        id: 1,
        name: "Business Card",
        category: "Printing",
        price: 5.50,
        isActive: true
    },
    {
        id: 2,
        name: "Flyer",
        category: "Printing",
        price: 3.00,
        isActive: true
    },
    {
        id: 3,
        name: "Poster",
        category: "Printing",
        price: 60.00,
        isActive: false
    },
    {
        id: 4,
        name: "T-Shirt",
        category: "Gift Items",
        price: 1200.00,
        isActive: true
    }
];

// Exercise 1 — Get active product names

function getActiveProductNames(products) {
    const activeProducts = products.filter((product) => {
        return product.isActive === true
    }).map((product) => {
        return product.name;
    })
    return activeProducts;

}

console.log(getActiveProductNames(products));

// Exercise 2 — Calculate total product price

function calculateTotalPrice(products) {
    const totalPrice = products.reduce((total, product) => {
        return total + product.price;
    }, 0)
    return totalPrice;
}

console.log(calculateTotalPrice(products));

// Exercise 3 — Find products by category
function getProductsByCategory(products, category) {
    const categoryName = category.toLowerCase();
    const foundCategory = products.filter((product) => {
        return categoryName === product.category.toLowerCase();
    })
    return foundCategory;
}

console.log(getProductsByCategory(products, "PRINTING"));
console.log(getProductsByCategory(products, "gift items"));


// Exercise 4 — Find product by ID
function findProductById(products, productId) {
    const foundProduct = products.find((product) => {
        return productId === product.id;
    })
    return foundProduct;

}
console.log(findProductById(products, 2));
console.log(findProductById(products, 100));


// Exercise 5 — Check product availability
function hasActiveProducts(products) {
    const hasProduct = products.some((product) => {
        return product.isActive === true;
    })
    return hasProduct;
}

console.log(hasActiveProducts(products));
console.log(hasActiveProducts([]));