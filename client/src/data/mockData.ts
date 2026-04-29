export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
  rating: number;
  reviews: number;
  stock: number;
  features: string[];
  sku: string;
}

export const CATEGORIES = ['All', 'Laptops', 'Smartphones', 'Home Appliances', 'Cameras', 'Accessories'];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'ARIETE 0979 Vintage Oven',
    category: 'Home Appliances',
    price: 110,
    description: 'Beautiful vintage design oven with multiple cooking modes and compact size.',
    image: 'https://i5.walmartimages.com/seo/Poedagar-Men-Watch-Luxury-Business-Quartz-Watches-Stainless-Stain-Strap-Sport-Chronograph-Men-39-s-Wristwatch-Waterproof-Luminous-Quartz-Wristwatches_0a3f659e-2302-4d61-97fe-ebbeade9a540.a73cdee72274341e56791251134a46c4.jpeg',
    rating: 4,
    reviews: 24,
    stock: 15,
    features: ['1380W Power', '18L Capacity', 'Vintage Design'],
    sku: '730035'
  },
  {
    id: '2',
    name: 'ARIETE 986 Electric Oven',
    category: 'Home Appliances',
    price: 150,
    description: 'High performance electric oven for modern kitchens.',
    image: 'https://i5.walmartimages.com/seo/Poedagar-Men-Watch-Luxury-Business-Quartz-Watches-Stainless-Stain-Strap-Sport-Chronograph-Men-39-s-Wristwatch-Waterproof-Luminous-Quartz-Wristwatches_0a3f659e-2302-4d61-97fe-ebbeade9a540.a73cdee72274341e56791251134a46c4.jpeg',
    rating: 5,
    reviews: 12,
    stock: 8,
    features: ['2000W Power', '45L Capacity', 'Convection Mode'],
    sku: '730036'
  },
  {
    id: '3',
    name: 'Bamix DeLuxe M200 Blender',
    category: 'Home Appliances',
    price: 230,
    description: 'Swiss-made professional hand blender for ultimate precision.',
    image: 'https://i5.walmartimages.com/seo/Poedagar-Men-Watch-Luxury-Business-Quartz-Watches-Stainless-Stain-Strap-Sport-Chronograph-Men-39-s-Wristwatch-Waterproof-Luminous-Quartz-Wristwatches_0a3f659e-2302-4d61-97fe-ebbeade9a540.a73cdee72274341e56791251134a46c4.jpeg',
    rating: 4.5,
    reviews: 45,
    stock: 20,
    features: ['200W Motor', 'Multiple Attachments', 'Ergonomic Grip'],
    sku: '730044'
  },
  {
    id: '4',
    name: 'Bamix Luxurylin M200',
    category: 'Home Appliances',
    price: 605,
    description: 'Luxury edition hand blender with gold finish and complete accessory set.',
    image: 'https://i5.walmartimages.com/seo/Poedagar-Men-Watch-Luxury-Business-Quartz-Watches-Stainless-Stain-Strap-Sport-Chronograph-Men-39-s-Wristwatch-Waterproof-Luminous-Quartz-Wristwatches_0a3f659e-2302-4d61-97fe-ebbeade9a540.a73cdee72274341e56791251134a46c4.jpeg',
    rating: 5,
    reviews: 8,
    stock: 5,
    features: ['Gold Plated', 'Swiss Engineered', 'Lifetime Warranty'],
    sku: '730043'
  },
  {
    id: '5',
    name: 'Bosch KUW20VHF0G Wine Cooler',
    category: 'Home Appliances',
    price: 745,
    description: 'Professional wine cooler with dual temperature zones.',
    image: 'https://i5.walmartimages.com/seo/Poedagar-Men-Watch-Luxury-Business-Quartz-Watches-Stainless-Stain-Strap-Sport-Chronograph-Men-39-s-Wristwatch-Waterproof-Luminous-Quartz-Wristwatches_0a3f659e-2302-4d61-97fe-ebbeade9a540.a73cdee72274341e56791251134a46c4.jpeg',
    rating: 4.8,
    reviews: 15,
    stock: 3,
    features: ['21 Bottle Capacity', 'Dual Zone', 'UV Protection'],
    sku: '730023'
  },
  {
    id: '6',
    name: 'MacBook Pro 16" M3 Max',
    category: 'Laptops',
    price: 3499,
    description: 'The most powerful MacBook ever, built for extreme workflows.',
    image: 'https://i5.walmartimages.com/seo/Poedagar-Men-Watch-Luxury-Business-Quartz-Watches-Stainless-Stain-Strap-Sport-Chronograph-Men-39-s-Wristwatch-Waterproof-Luminous-Quartz-Wristwatches_0a3f659e-2302-4d61-97fe-ebbeade9a540.a73cdee72274341e56791251134a46c4.jpeg',
    rating: 5,
    reviews: 120,
    stock: 10,
    features: ['M3 Max Chip', '64GB RAM', '2TB SSD'],
    sku: '882001'
  },
  {
    id: '7',
    name: 'iPhone 15 Pro Max',
    category: 'Smartphones',
    price: 1199,
    description: 'Titanium design, A17 Pro chip, and the best iPhone camera system yet.',
    image: 'https://i5.walmartimages.com/seo/Poedagar-Men-Watch-Luxury-Business-Quartz-Watches-Stainless-Stain-Strap-Sport-Chronograph-Men-39-s-Wristwatch-Waterproof-Luminous-Quartz-Wristwatches_0a3f659e-2302-4d61-97fe-ebbeade9a540.a73cdee72274341e56791251134a46c4.jpeg',
    rating: 4.9,
    reviews: 450,
    stock: 50,
    features: ['Titanium Frame', 'A17 Pro Chip', '48MP Camera'],
    sku: '991005'
  }
];


