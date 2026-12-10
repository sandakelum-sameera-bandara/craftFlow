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

// Challenge A — Get inactive products
function getInactiveProducts(products) {
    const inactiveProducts = products.filter((product) => {
        return product.isActive === false;
    })
    return inactiveProducts;
}

console.log(getInactiveProducts(products));

// Challenge B — Generate product labels
function generateProductLabels(products) {
    const label = products.map((product) => {
        console.log(`${product.name} - Rs. ${product.price.toFixed(2)}`)
    })
    return label;
}
generateProductLabels(products)

// Challenge C — Calculate active product value
function calculateActiveProductValue(products) {
    const activeProduct = products.filter((product) => {
        return product.isActive === true;
    }).reduce((total, product) => {
        return total + product.price;
    },0)
    return activeProduct;
}

console.log(calculateActiveProductValue(products));

// Challenge D — Check prices
function areAllPricesValid(products) {
    const validPrice = products.every((product) => {
        return (typeof product.price === "number") && (!Number.isNaN(product.price)) && product.price > 0            
    })
    return validPrice;
}
console.log(areAllPricesValid(products));

// Challenge E — Create a reusable callback processor
function processProducts(products, callback) {
    return callback(products)
}

function getAllProducts(products){
    const allProducts = products.map((product) => {
        return product.name;
    })
    return allProducts;
}

function getInactiveProducts(products) {
    const inactiveProducts = products.filter((product) => {
        return product.isActive === true;
    })
    return inactiveProducts;
}

console.log(processProducts(products, getAllProducts))

