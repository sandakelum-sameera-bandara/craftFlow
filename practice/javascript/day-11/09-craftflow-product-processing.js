// how to implement in javascript

// 1. Product inventory report

// Write:
// function generateProductReport(products) {

// }


// Display:
// - Total product count.
// - Active product count.
// - Inactive product count.
// - Total catalogue value.
// - Average product price.
// 2. Search products

// Write:
// function searchProducts(products, searchTerm) {

// }


// Requirements:
// - Search product names.
// - Search should be case-insensitive.
// - Return all matching products.
// - Return an empty array if nothing matches.
// Hint: Explore .toLowerCase() and .includes().

// 3. Update product status

// Write:
// function updateProductStatus(products, productId, newStatus) {

// }


// Requirements:
// - Find the product by ID.
// - Update its isActive property.
// - Return true if successful.
// - Return false if the product does not exist or the status is invalid.
// Only Boolean values are allowed for newStatus.

// 4. Generate a quotation summary

// Use this quotation data:
// const quotationItems = [
//  {
//  productName: "Business Card",
//  quantity: 500,
//  unitPrice: 5
//  },
//  {
//  productName: "Flyer",
//  quantity: 1000,
//  unitPrice: 3
//  },
//  {
//  productName: "Poster",
//  quantity: 50,
//  unitPrice: 60
//  }
// ];


// Write:
// function calculateQuotationTotal(items) {

// }


// Calculate each item's subtotal and the overall quotation total.

// Expected result:
// ProductSubtotal
// Business Card2,500
// Flyer3,000
// Poster3,000
// Total8,500

// 5. Nested-loop option report

// Use this data:
// const productsWithOptions = [
//  {
//  name: "Business Card",
//  options: ["Single Side", "Double Side"]
//  },
//  {
//  name: "Flyer",
//  options: ["A4", "A5", "A6"]
//  },
//  {
//  name: "Banner",
//  options: ["Indoor", "Outdoor"]
//  }
// ];


// Use nested loops to display all products and their available options.

// Also calculate the total number of options.

// Expected result:
// Total products: 3
// Total options: 7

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

// 1. Product inventory report


// function generateProductReport(products) {
//     let count = 0

//     // Total product count.
//     for (const product of products){
//         if(product){
//             count ++
//         }
//     }
//     return `Number of products: ${count}`;

//     // Active product count.
//     for (const product of products) {
//         if(product.isActive){
//             count++
//         }
//     }
//     return `Number of active products: ${count}`;

//     // Inactive product count.
//     for (const product of products) {
//         if(!product.isActive){
//             count++
//         }
//     }
//     return `Number of inactive products: ${count}`;

//     // Total catalogue value.
//     for (const product of products){
//         if(product.category){
//             count++
//         }
//     }
//     return `Number of total catelogue value: ${count}`;


//     // Average product price.
//     for (const product of products) {
//         count += product.price
//     }
//     return `Average product price is ${count/(products.length)}`;

// }

// console.log(generateProductReport(products));
function generateProductReport(products) {
    const totalCount = products.length;
    let activeCount = 0;
    let inactiveCount = 0;
    let totalValue = 0;

    for (const product of products) {
        if (product.isActive) {
            activeCount++;
        } else {
            inactiveCount++;
        }
        totalValue += product.price;
    }

    const averagePrice = totalCount > 0 ? totalValue / totalCount : 0;

    console.log(`Total product count: ${totalCount}`);
    console.log(`Active product count: ${activeCount}`);
    console.log(`Inactive product count: ${inactiveCount}`);
    console.log(`Total catalogue value: ${totalValue}`);
    console.log(`Average product price: ${averagePrice.toFixed(2)}`);
}

generateProductReport(products);

// 2. Search products

function searchProducts(products, searchTerm) {
    let names = [];

    for (const product of products){
        const searchTerm = searchTerm.toLowerCase()
        searchTerm = product.name.toLowerCase();
        if(!searchTerm){

        }
    }
}

function searchProducts(products, searchTerm) {
    const cleanTerm = searchTerm.toLowerCase();

    return products.filter(product => 
        product.name.toLowerCase().includes(cleanTerm)
    );
}

// 3. Update product status
function updateProductStatus(products, productId, newStatus) {
    // Reject anything that isn't strictly true or false
    if (typeof newStatus !== "boolean") {
        return false;
    }

    const product = products.find(p => p.id === productId);

    // Return false if no product matched the ID
    if (!product) {
        return false;
    }

    product.isActive = newStatus;
    return true;
}

// 4. Generate a quotation summary
const quotationItems = [
    { productName: "Business Card", quantity: 500, unitPrice: 5 },
    { productName: "Flyer", quantity: 1000, unitPrice: 3 },
    { productName: "Poster", quantity: 50, unitPrice: 60 }
];

function calculateQuotationTotal(items) {
    let grandTotal = 0;

    console.log("Product\t\tSubtotal");
    
    for (const item of items) {
        const subtotal = item.quantity * item.unitPrice;
        grandTotal += subtotal;
        console.log(`${item.productName}\t\t${subtotal.toLocaleString()}`);
    }

    console.log(`Total\t\t${grandTotal.toLocaleString()}`);
    return grandTotal;
}


// 5. Nested-loop option report
const productsWithOptions = [
    { name: "Business Card", options: ["Single Side", "Double Side"] },
    { name: "Flyer", options: ["A4", "A5", "A6"] },
    { name: "Banner", options: ["Indoor", "Outdoor"] }
];

function generateOptionReport(productsList) {
    let totalOptions = 0;

    for (const product of productsList) {
        console.log(`Product: ${product.name}`);
        
        for (const option of product.options) {
            console.log(`  - ${option}`);
            totalOptions++;
        }
    }

    console.log(`\nTotal products: ${productsList.length}`);
    console.log(`Total options: ${totalOptions}`);
}
