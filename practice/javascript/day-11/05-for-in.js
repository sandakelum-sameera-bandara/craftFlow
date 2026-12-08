//for...in loop practices
const quotation = {
    quotationId: "Q001",
    customerName: "Customer A",
    productName: "Business Card",
    quantity: 500,
    totalAmount: 12500
};

for (const key in quotation){
    console.log(key, quotation[key]);
}
