const currentDate = new Date();
console.log(currentDate.getFullYear());
console.log(currentDate.getMonth());
console.log(currentDate.getDate());

const quotationDate = new Date(2026, 11, 9);
const expiryDate = quotationDate.setDate(quotationDate.getDate() + 7);

console.log(quotationDate.toLocaleDateString("en-GB"));

console.log(quotationDate.toISOString());

console.log(expiryDate > quotationDate);
console.log(expiryDate < quotationDate);
