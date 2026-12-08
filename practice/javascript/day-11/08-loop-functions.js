const products = [
    {
        id: "P001",
        name: "Business Card",
        category: "Printing",
        price: 2500,
        minimumQuantity: 100,
        isActive: true
    },
    {
        id: "P002",
        name: "Flyer",
        category: "Printing",
        price: 1500,
        minimumQuantity: 500,
        isActive: true
    },
    {
        id: "P003",
        name: "Poster",
        category: "Printing",
        price: 3000,
        minimumQuantity: 50,
        isActive: false
    },
    {
        id: "P004",
        name: "Logo Design",
        category: "Designing",
        price: 5000,
        minimumQuantity: 1,
        isActive: true
    },
    {
        id: "P005",
        name: "Banner",
        category: "Advertising",
        price: 4500,
        minimumQuantity: 1,
        isActive: true
    }
];

// Task 1: Display all products
function displayAllProducts(products) {
    for (const product of products) {
        console.log(product);
    }

};

displayAllProducts(products);

// Task 2: Count active products
function countActiveProducts(products) {

    let count = 0;

    for (const product of products) {
        if(product.isActive) {
            count++;
        }
    }

    return count;
};

console.log(countActiveProducts(products));

// Task 3: Calculate total catalogue value
function calculateTotalProductPrice(products) {

    let total = 0;

    for (const product of products) {
        total += product.price
    }

    return total;
}

console.log(calculateTotalProductPrice(products));

// Task 4: Find products by price
function findExpensiveProducts(products, minimumPrice) {

    const selectedProducts = [];

    for (const product of products) {
        if (product.price >= minimumPrice) {
            selectedProducts.push(product.name);
        }
    }
    // Add matching products using push()

    return selectedProducts;
}

console.log(findExpensiveProducts(products, 2500))

// Task 5: Count products by category
function countProductsByCategory(products) {
    const counts = {};

    // Use a loop.
    for (const product of products) {
        const category = product.category;

        // Check whether the category exists in counts.
        if (!counts[category]) {
            // If not, initialise it to zero.
            counts[category] = 0;
        }

        // Increase the count.
        counts[category]++;
    }

    return counts;
}

console.log(countProductsByCategory(products));