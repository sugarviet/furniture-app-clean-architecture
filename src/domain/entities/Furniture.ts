export interface Furniture {
  id: string;
  name: string;
  description: string;
  price: number;
  category: FurnitureCategory;
  material: FurnitureMaterial;
  dimensions: FurnitureDimensions;
  images: string[];
  inStock: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export enum FurnitureCategory {
  SOFA = 'sofa',
  CHAIR = 'chair',
  TABLE = 'table',
  BED = 'bed',
  WARDROBE = 'wardrobe',
  SHELF = 'shelf',
  LAMP = 'lamp',
  DECORATION = 'decoration'
}

export enum FurnitureMaterial {
  WOOD = 'wood',
  METAL = 'metal',
  PLASTIC = 'plastic',
  FABRIC = 'fabric',
  LEATHER = 'leather',
  GLASS = 'glass',
  MARBLE = 'marble'
}

export interface FurnitureDimensions {
  width: number;
  height: number;
  depth: number;
  unit: 'cm' | 'inches';
}
