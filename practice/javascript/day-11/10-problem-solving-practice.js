const products = [
    {id: 1, name: "Business Card", isActive: true},
    {id: 2, name: "Flyer", isActive: false},
    {id: 3, name: "Poster", isActive: true},
    {id: 4, name: "Mug", isActive: true},
    {id: 5, name: "T-shirt", isActive: false},
    {id: 6, name: "Bus sticker", isActive: true}
];

function countActiveProducts(products){
    let count = 0;

    for (const product of products){
        if(product.isActive === true){
            count++;
        }
    }
    return count;
}

console.log(countActiveProducts(products));
console.log(countActiveProducts([]));
console.log(countActiveProducts([
  { name: "Poster", isActive: false }
]));
console.log(countActiveProducts([
  { name: "Flyer", isActive: true },
  { name: "Mug", isActive: true }
]));



const quotationItems = [
  {
    name: "Business Card",
    quantity: 200,
    unitPrice: 5
  },
  {
    name: "Flyer",
    quantity: 500,
    unitPrice: 3
  },
  {
    name: "Poster",
    quantity: 20,
    unitPrice: 60
  }
];

function totalQuotationPrice(quotationItems){
    let total = 0

    for (const item of quotationItems) {
        const subtotal = item.quantity * item.unitPrice;
        total += subtotal;
    }
    return `Total price of the quotation is ${total}`
}

console.log(totalQuotationPrice(quotationItems));
console.log(totalQuotationPrice([]));

function searchProducts (products, searchTerm){
    let includeProducts = [];

    for (const product of products) {
        const term = searchTerm.toLowerCase();
        const searchName = product.name.toLowerCase().includes(term);

        if(searchName === true){
            includeProducts.push(product);
        }
    }
    return includeProducts;
}

console.log(searchProducts (products, "bus"));
console.log(searchProducts (products, "Fly"));
console.log(searchProducts (products, "mug"));
console.log(searchProducts (products, "t-shirt"));

function updateProductStatus (products, productID, newStatus){
    if(typeof newStatus !== "boolean"){
        return `The status is invalid`;
    }

    const findProduct = products.find((product) => {
        return product.id === productID
    })
    if(findProduct){
        findProduct.isActive = newStatus;
        return `Update succeed`;

    }
    return `Product doesn't exist`;


    // following commented code is wrong but it's how was i think first about this program

    // for (const product of products){
    //     if(product.id === productID){

    //         if(typeof newStatus !== "boolean"){
    //             return `The status is invalid`;
                 
    //         }
    //         product.isActive = newStatus;
    //         return `Update succeed`;
    //     }
    //     return `Product doesn't exist`;


    // }
}

console.log(updateProductStatus(products, 2, true));
console.log(products);
console.log(updateProductStatus(products, 999, false));
console.log(updateProductStatus(products, 1, "yes"));