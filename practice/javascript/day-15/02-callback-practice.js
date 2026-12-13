function getQuotation(callback) {
    // Use setTimeout
    // Create quotation data
    // Pass quotation to callback
    setTimeout(() => {
        const quotationItem = {
            id: 101,
            customerName: "Sameera",
            total: 3700
        };
        callback(quotationItem);
    },1000);
}
function displayItem(quotationItem){
    console.log(`Quotation #${quotationItem.id}`);
    console.log(`Customer: ${quotationItem.customerName}`);
    console.log(`Total: Rs.${quotationItem.total}`)
}

getQuotation(displayItem)
