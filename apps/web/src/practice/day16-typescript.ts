export {};

type ProductStatus = "ACTIVE" | "INACTIVE";

interface QuotationItem {
    productId: number;
    quantity: number;
    unitPrice: number;
}

interface Customer {
    id: number;
    name: string;
    email?: string;
    phone: string | null;
}

function calculateQuotationTotal(items: QuotationItem[]): number {
    if (!Array.isArray(items) || items.length === 0) {
        throw new Error("Quotation items cannot be empty.");
    }

    let total = 0;

    for (const item of items) {
        if (!Number.isInteger(item.quantity) || item.quantity <= 0) {
            throw new Error("Quantity must be a positive integer.");
        }

        if (!Number.isFinite(item.unitPrice) || item.unitPrice <= 0) {
            throw new Error("Unit price must be a positive finite number.");
        }

        total += item.quantity * item.unitPrice;
    }

    return total;
}

function getCustomerContact(customer: Customer): string {
    if (customer.email) {
        return customer.email;
    }

    if (customer.phone !== null) {
        return customer.phone;
    }

    return "No contact information";
}

const quotationItems: QuotationItem[] = [
    {
        productId: 1,
        quantity: 200,
        unitPrice: 5
    },
    {
        productId: 2,
        quantity: 100,
        unitPrice: 3
    }
];

const customer: Customer = {
    id: 1,
    name: "Sameera",
    email: "customer@gmail.com",
    phone: null
};

const status: ProductStatus = "ACTIVE";

console.log("Quotation total:", calculateQuotationTotal(quotationItems));
console.log("Customer contact:", getCustomerContact(customer));
console.log("Product status:", status);