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

function searchProductByName(products, searchTerm) {
    const term = searchTerm.toLowerCase();

    const matchProduct= products.find((product) => {
        return product.name.toLowerCase().includes(term)
    })
    if(!matchProduct){
        return false;
    }
    return matchProduct;
}

console.log(searchProductByName(products, "BUSINESS"));
console.log(searchProductByName(products, "jhkc"));


function calculateDiscountedPrice(price, discountPercentage){

    
    if ((typeof price === "number") && (price > 0) && (0 <  discountPercentage) && (discountPercentage <= 100)){
        const discountPrice = price - (price * (discountPercentage/100));
        return discountPrice;
    }
    return NaN;

}

console.log(
    calculateDiscountedPrice(900, 20)
);

function formatProductInformation(product) {
    const foundProduct = products.find((item) => { 
        return item.name === product 
    })
    if (foundProduct){
        console.log(`Product: ${foundProduct.name}`);
        console.log(`Category: ${foundProduct.category}`);
        console.log(`Price: Rs.${foundProduct.price.toFixed(2)}`);
        console.log(`Status: ${foundProduct.isActive}`);
        return foundProduct;
    }
    return `Product not found.`
}

formatProductInformation("Business Card");


function isQuotationExpired(expiryDate, currentDate){
    if (expiryDate > currentDate){
        return true;
    }
    return false;
};

const expiry = new Date("2026-12-01");
const current = new Date("2026-12-09");

console.log(isQuotationExpired(expiry, current));