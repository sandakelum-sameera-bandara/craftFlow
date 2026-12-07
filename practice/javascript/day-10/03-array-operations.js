// Add "Banner" to the end.
// Add "Sticker" to the beginning.
// Change "Flyer" to "Brochure".
// Remove the last element.
// Check whether "Poster" exists.
// Find the index of "Brochure".
// Create a separate array containing the first two elements.

const products = ["Business Card", "Flyer", "Poster"]

products.push("Banner");
console.log(products);

products.unshift("Sticker");
console.log(products);

products.splice(2,1, "Brochure")
console.log(products);

products.pop();
console.log(products);

console.log(products.includes("Poster"));

console.log(products.indexOf("Brochure"));

const selectedProducts = products.slice(0,2);
console.log(selectedProducts);