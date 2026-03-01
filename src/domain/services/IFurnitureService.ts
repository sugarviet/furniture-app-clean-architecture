import { Furniture, FurnitureCategory } from '../entities/Furniture';

export interface IFurnitureService {
  getFurnitureById(id: string): Promise<Furniture>;
  getAllFurniture(): Promise<Furniture[]>;
  getFurnitureByCategory(category: FurnitureCategory): Promise<Furniture[]>;
  searchFurniture(query: string): Promise<Furniture[]>;
  checkAvailability(furnitureId: string): Promise<boolean>;
}
