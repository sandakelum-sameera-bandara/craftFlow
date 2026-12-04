// If quantity is zero or negative, display Invalid quantity.
// If quantity is below 100, display Minimum quantity is 100.
// If quantity is between 100 and 999, display Standard quantity accepted.
// If quantity is 1000 or more, display Large quantity accepted.

// const quantity = -10;
// const quantity = 0;
// const quantity = 50;
// const quantity = 500;
// const quantity = 1000;
const quantity = 2000;

if (quantity <= 0) {
    console.log("Invalid quantity.");
} else if (quantity < 100) {
    console.log("Minimum quantity is 100.");
} else if (quantity >= 100 && quantity <= 999) {
    console.log("Standard quantity accepted.");
} else {
    console.log("Large quantity accepted.");
}