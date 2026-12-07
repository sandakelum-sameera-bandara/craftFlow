const quotationItems = [
    {
        productId: "P001",
        productName: "Business Card",
        quantity: 1000,
        unitPrice: 2.50
    },
    {
        productId: "P002",
        productName: "Flyer",
        quantity: 500,
        unitPrice: 3.00
    },
    {
        productId: "P003",
        productName: "Poster",
        quantity: 200,
        unitPrice: 5.00
    }
];

//1
const totalQuotationItems = quotationItems.reduce((total) => {
    return total + 1;
},0);
console.log(totalQuotationItems);

//3
const quotationItemAmount = quotationItems.map((item) => {
    return item.quantity * item.unitPrice;
});
console.log(quotationItemAmount);

//4
const names = quotationItems.map((item) => {
    return item.productName;
});
console.log(names);

//5
const selectedItem = quotationItems.find((item) => {
    return item.productId === "P002";
})
console.log(selectedItem);