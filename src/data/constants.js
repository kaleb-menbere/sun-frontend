/**
 * Application-wide constants and mock data for Sun Optical Technologies.
 * This file is required by components like ContactSection and Hero.
 */

export const COMPANY_DATA = {
    name: "Sun Optical Technologies Plc",
    motto: "Advanced Eye Care Technology & Quality Service.",
    history: "Founded in 2010, Sun Optical has rapidly become a leader in optical lens production and distribution in East Africa.",
    mission: "To provide accessible, high-quality eye care products using state-of-the-art technology.",
    contact: {
        phone: "+251 912 345 678",
        email: "info@sunoptical.et",
        website: "www.sunoptical.et",
    },
    address: {
        street: "Bole Road, 10th Floor",
        city: "Addis Ababa",
        country: "Ethiopia",
    },
    accreditation: "ISO 9001 Certified",
};

export const NAV_LINKS = [
    { name: 'Home', href: '#home' },
    { name: 'Products', href: '#products' },
    { name: 'Overview', href: '#overview' },
    { name: 'Contact', href: '#contact' },
];

export const MOCK_PRODUCTS = [
    { id: 1, name: 'Single Vision Lenses', category: 'Standard', price: '$$', imageUrl: 'https://placehold.co/400x300/1e293b/a5b4fc?text=Single+Vision' },
    { id: 2, name: 'Progressive Lenses', category: 'Premium', price: '$$$', imageUrl: 'https://placehold.co/400x300/1e293b/a5b4fc?text=Progressive' },
    { id: 3, name: 'Blue Light Filters', category: 'Specialty', price: '$$', imageUrl: 'https://placehold.co/400x300/1e293b/a5b4fc?text=Blue+Filter' },
    { id: 4, name: 'Photochromic Lenses', category: 'Premium', price: '$$$', imageUrl: 'https://placehold.co/400x300/1e293b/a5b4fc?text=Photochromic' },
];