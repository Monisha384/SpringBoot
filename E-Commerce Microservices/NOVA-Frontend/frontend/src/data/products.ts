import type { Product } from "../types";

export const categories = [
  { name: "Mobiles", icon: "📱", color: "lavender" },
  { name: "Electronics", icon: "🎧", color: "blue" },
  { name: "Fashion", icon: "👟", color: "pink" },
  { name: "Home", icon: "🛋️", color: "peach" },
  { name: "Beauty", icon: "✨", color: "purple" },
  { name: "Appliances", icon: "🧊", color: "mint" },
  { name: "Grocery", icon: "🥑", color: "yellow" },
  { name: "Sports", icon: "🏸", color: "green" }
];

export const products: Product[] = [
  { id:1, name:"Apple iPhone 15 (128 GB)", category:"Mobiles", price:58999, oldPrice:69900, rating:4.6, reviews:2841, image:"https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=700", badge:"Bestseller", description:"Dynamic display, advanced camera system and all-day performance." },
  { id:2, name:"Sony WH-1000XM5 Wireless Headphones", category:"Electronics", price:24990, oldPrice:34990, rating:4.5, reviews:1260, image:"https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=700", badge:"Top rated", description:"Immersive sound with premium noise cancellation." },
  { id:3, name:"Minimal Everyday Sneakers", category:"Fashion", price:1899, oldPrice:2999, rating:4.3, reviews:842, image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700", badge:"Deal of the day", description:"Comfort-first sneakers designed for everyday movement." },
  { id:4, name:"Modern Ceramic Table Lamp", category:"Home", price:1499, oldPrice:2299, rating:4.4, reviews:316, image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=700", description:"A warm, minimal accent for your favourite corner." },
  { id:5, name:"Daily Hydration Skincare Set", category:"Beauty", price:999, oldPrice:1499, rating:4.2, reviews:528, image:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700", badge:"Value pack", description:"A simple daily routine for soft, hydrated skin." },
  { id:6, name:"Smart Fitness Watch", category:"Electronics", price:3299, oldPrice:4999, rating:4.1, reviews:1704, image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700", description:"Track activity, stay connected and keep moving." },
  { id:7, name:"Classic Everyday Backpack", category:"Fashion", price:1299, oldPrice:1999, rating:4.4, reviews:691, image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700", description:"A versatile carry-all with smart everyday storage." },
  { id:8, name:"Compact Espresso Coffee Maker", category:"Appliances", price:6499, oldPrice:8999, rating:4.5, reviews:219, image:"https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=700", badge:"Limited offer", description:"Bring café-style coffee into your home." }
];