import { Furniture, FurnitureCategory, FurnitureMaterial } from '../../domain/entities/Furniture';

export const sampleFurniture: Omit<Furniture, 'id' | 'createdAt' | 'updatedAt'>[] = [
  {
    name: 'Modern Leather Sofa',
    description: 'A comfortable and stylish leather sofa perfect for any modern living room. Features premium Italian leather and sturdy wooden frame.',
    price: 1299.99,
    category: FurnitureCategory.SOFA,
    material: FurnitureMaterial.LEATHER,
    dimensions: {
      width: 200,
      height: 85,
      depth: 95,
      unit: 'cm'
    },
    images: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400',
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400'
    ],
    inStock: true
  },
  {
    name: 'Oak Dining Table',
    description: 'Beautiful solid oak dining table that seats 6 people comfortably. Perfect for family gatherings and dinner parties.',
    price: 899.99,
    category: FurnitureCategory.TABLE,
    material: FurnitureMaterial.WOOD,
    dimensions: {
      width: 180,
      height: 75,
      depth: 90,
      unit: 'cm'
    },
    images: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400'
    ],
    inStock: true
  },
  {
    name: 'Ergonomic Office Chair',
    description: 'Professional ergonomic office chair with lumbar support and adjustable height. Designed for long working hours.',
    price: 449.99,
    category: FurnitureCategory.CHAIR,
    material: FurnitureMaterial.FABRIC,
    dimensions: {
      width: 65,
      height: 120,
      depth: 65,
      unit: 'cm'
    },
    images: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400'
    ],
    inStock: false
  },
  {
    name: 'Minimalist Floor Lamp',
    description: 'Sleek and modern floor lamp with adjustable brightness. Perfect for reading and ambient lighting.',
    price: 129.99,
    category: FurnitureCategory.LAMP,
    material: FurnitureMaterial.METAL,
    dimensions: {
      width: 30,
      height: 160,
      depth: 30,
      unit: 'cm'
    },
    images: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400'
    ],
    inStock: true
  },
  {
    name: 'Queen Size Bed Frame',
    description: 'Modern platform bed frame with built-in storage drawers. Made from sustainable bamboo wood.',
    price: 799.99,
    category: FurnitureCategory.BED,
    material: FurnitureMaterial.WOOD,
    dimensions: {
      width: 160,
      height: 80,
      depth: 200,
      unit: 'cm'
    },
    images: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400'
    ],
    inStock: true
  },
  {
    name: 'Glass Coffee Table',
    description: 'Elegant glass coffee table with chrome legs. Perfect centerpiece for modern living rooms.',
    price: 349.99,
    category: FurnitureCategory.TABLE,
    material: FurnitureMaterial.GLASS,
    dimensions: {
      width: 120,
      height: 45,
      depth: 60,
      unit: 'cm'
    },
    images: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400'
    ],
    inStock: true
  },
  {
    name: '6-Door Wardrobe',
    description: 'Spacious wardrobe with ample storage space. Features mirrored doors and internal organization system.',
    price: 1199.99,
    category: FurnitureCategory.WARDROBE,
    material: FurnitureMaterial.WOOD,
    dimensions: {
      width: 240,
      height: 220,
      depth: 60,
      unit: 'cm'
    },
    images: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400'
    ],
    inStock: true
  },
  {
    name: '5-Shelf Bookcase',
    description: 'Tall bookcase with 5 adjustable shelves. Perfect for books, decorations, and storage.',
    price: 299.99,
    category: FurnitureCategory.SHELF,
    material: FurnitureMaterial.WOOD,
    dimensions: {
      width: 80,
      height: 180,
      depth: 30,
      unit: 'cm'
    },
    images: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400'
    ],
    inStock: false
  }
];
