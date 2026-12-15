type Product = {
        id: number;
        name: string;
        price: number;
        isActive: boolean;
        description?: string;
}

const objectOne: Product = {
    id: 1,
    name: "Business Card",
    price: 5.50,
    isActive: true,
    description: "Premium Business Cards"
}

const objectTwo: Product = {
    id: 2,
    name: "Flyer",
    price: 3.00,
    isActive: false,
}


function calculateSubtotal(
    quantity: number,
    unitPrice: number
): number {
    if(!Number.isInteger(quantity) || quantity <= 0){
        throw new Error("Quantity must be positive integer.")
    }
    if(!Number.isFinite(unitPrice) || unitPrice <= 0){
        throw new Error("Price must be positive")
    }
    const subtotal = quantity * unitPrice;
    return subtotal;
}
calculateSubtotal(100, 5.50);


type QuotationStatus = "PENDING" | "APPROVED" | "REJECTED"
const quotationStatus: QuotationStatus = "PENDING";



const customer: Customer = {
    id: 1,
    name: "Kasun",
    email: "customer@gmail.com"
};



interface Customer {
    id: number,
    name: string,
    email?: string
}

interface QuotationItems {
    productId: number,
    quantity: number,
    unitPrice: number
}

const items: QuotationItems[] = [
    { productId: 1, quantity: 100, unitPrice: 5 },
    { productId: 2, quantity: 200, unitPrice: 3 },
    { productId: 3, quantity: 50, unitPrice: 10 }
];


function calculateQuotationTotal (items: QuotationItems[]): number {
    if(!Array.isArray(items) || items.length === 0) {
        throw new Error("Quotatation items must not be empty.")
    }
    let total = 0

    for(const item of items){
        if(!Number.isInteger(item.quantity) || item.quantity <= 0){
            throw new Error("Quantity must be positive integer")
        }
        if(!Number.isFinite(item.unitPrice) || item.unitPrice <= 0){
            throw new Error("Unit price must be positive finite number.")
        }

        total += item.quantity * item.unitPrice;
    }
    return total;

}

console.log(calculateQuotationTotal(items));
console.log(objectOne);
console.log(objectTwo);
console.log(quotationStatus);
console.log(customer);
