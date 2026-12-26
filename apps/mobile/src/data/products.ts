import type { Product } from "@/types/product"

export const products: Product[] = [
    {
        id: 1,
        name: "Business Card",
        shortDescription: "Professional custom business cards.",
        description: "Pocket-sized brand touchpoints built for meetings, counters, and quick handoffs—ideal for highlighting primary contact details, a clean logo, and a QR code on the back. Offer matte for glare-free readability or gloss for punchier color, plus bleed margins so borders stay clean after trimming.",
        price: 7.00
    },
    {
        id: 2,
        name: "Flyer",
        shortDescription: "High-quality promotional flyers.",       
        description: "Fast, budget-friendly single-sheet handouts for local promos, grand openings, menus, and counter stacks. Focus each flyer on one clear offer, concise value, and an obvious next step like a phone number, link, or QR code.",
        price: 2.00
    },
    {
        id: 3,
        name: "Poster",
        shortDescription: "Custom promotional poster printing.",
        description: "Wall- and window-ready prints designed to grab attention from a distance with one main headline, strong visual hierarchy, and plenty of breathing room. Great for launches, announcements, and storefront displays where overcrowding would hurt legibility.",
        price: 35.00
    },
    {
        id: 4,
        name: "Banner",
        shortDescription: "Custom promotional banner printing.",
        description: "Large-format signage—from roll-up stands to outdoor promo strips—made for high-traffic visibility at storefronts, events, exhibitions, and seasonal sales. Keep copy short, contrast high, and logos unmistakable so passersby read it in seconds.",
        price: 70.00
    },
    {
        id: 5,
        name: "Brochure",
        shortDescription: "Custom multi-fold brochures for business and marketing.",
        description: "Multi-panel folded guides (such as tri-folds) that organize deeper product specs, service tiers, and brand stories without overwhelming the reader. Pair consistent branding and crisp visuals with a clear call to action so prospects can compare options easily.",
        price: 12.00
    },
]
