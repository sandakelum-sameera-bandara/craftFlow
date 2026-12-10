const customerEmail = "  CUSTOMER@GMAIL.COM  ";
const productName = "Business Card Printing";
const artworkFile = "design-final.pdf";
const categories = "Printing,Designing,Advertising";
const orderNumber = "45";

console.log(customerEmail.trim());
console.log(customerEmail.toLowerCase());
console.log(productName.includes("Card"));
console.log(artworkFile.endsWith(".pdf"));
console.log(productName.slice(0,8));
console.log(productName.replaceAll(" ", "-"));
console.log(orderNumber.padStart(5, "0"));
console.log(categories.split(","));
const categoryNames = categories.split(",")
console.log(categoryNames)
console.log(categoryNames.join(" | "));
