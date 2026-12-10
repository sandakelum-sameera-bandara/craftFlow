const products = [
    {
        id: 1,
        name: "Business Card",
        category: "Printing",
        price: 5.50,
        isActive: true,
        createdAt: "2026-12-01"
    },
    {
        id: 2,
        name: "Flyer",
        category: "Printing",
        price: 3.00,
        isActive: true,
        createdAt: "2026-12-02"
    },
    {
        id: 3,
        name: "Poster",
        category: "Printing",
        price: 60.00,
        isActive: false,
        createdAt: "2026-12-03"
    },
    {
        id: 4,
        name: "T-Shirt",
        category: "Gift Items",
        price: 1200.00,
        isActive: true,
        createdAt: "2026-12-04"
    },
    {
        id: 5,
        name: "Photo Frame",
        category: "Gift Items",
        price: 850.00,
        isActive: false,
        createdAt: "2026-12-05"
    }
];

function searchProducts(products, searchTerm) {
    const matchingProducts = [];
    const term = searchTerm.toLowerCase();

    for (const product of products){
        const foundNames = product.name.toLowerCase().includes(term);

        if(foundNames){
            matchingProducts.push(product)
        }
    }
    return matchingProducts;        

}


console.log(searchProducts(products, "pho"))


function calculateDiscountedPrice(price, discountPercentage) {

    if((typeof price === "number") && (price > 0) && (0 < discountPercentage) && (discountPercentage <= 100)){
        const discountPrice = price - (price * (discountPercentage/100));
        const newPrice = discountPrice.toFixed(2);
        return newPrice;
    }
    return NaN;
}

console.log(calculateDiscountedPrice(1000, 10));
console.log(calculateDiscountedPrice(500, 20));
console.log(calculateDiscountedPrice(1000, 100));
console.log(calculateDiscountedPrice(-100, 10));
console.log(calculateDiscountedPrice(1000, 150));


function generateProductReport(products) {
    const allProducts = products.length;
    let activeProductsCount = 0;
    let inActiveProductCount = 0;
    let totalValue = 0;


    for (const product of products){

        if(product.isActive){
            activeProductsCount++;
        }else{
            inActiveProductCount++
        }
        totalValue += product.price;
    }

    const averagePrice = allProducts > 0 ? totalValue / allProducts : 0;
    const expensive = Math.max(...products.map((item) => {
        item.price;
        
        return item.name;
    }))



    console.log(`Metric                             Expected`);
    console.log(`Total products                     ${allProducts}`);
    console.log(`Active products                    ${activeProductsCount}`);
    console.log(`Inactive products                  ${inActiveProductCount}`);
    console.log(`Average price                      Rs.${Number(averagePrice.toFixed(2))}`);
    console.log(`Most expensive                     ${expensive}`);


}
generateProductReport(products);


const quotations = [
    {
        id: 101,
        customer: "Customer A",
        expiryDate: "2026-12-01"
    },
    {
        id: 102,
        customer: "Customer B",
        expiryDate: "2026-12-15"
    },
    {
        id: 103,
        customer: "Customer C",
        expiryDate: "2026-12-05"
    }
];

function getExpiredQuotations(quotations, currentDate) {

    const expiry = quotations.filter((quotation) => {
        return quotation.expiryDate < currentDate;
    })
    expiry.forEach((item) => {
        console.log(item.id);
    });

}

getExpiredQuotations(quotations, "2026-12-10");
