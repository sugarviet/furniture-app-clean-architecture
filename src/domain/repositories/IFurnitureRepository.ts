import { Furniture, FurnitureCategory } from '../entities/Furniture';

export interface IFurnitureRepository {
  findById(id: string): Promise<Furniture | null>;
  findAll(): Promise<Furniture[]>;
  findByCategory(category: FurnitureCategory): Promise<Furniture[]>;
  search(query: string): Promise<Furniture[]>;
  create(furniture: Omit<Furniture, 'id' | 'createdAt' | 'updatedAt'>): Promise<Furniture>;
  update(id: string, furniture: Partial<Furniture>): Promise<Furniture>;
  delete(id: string): Promise<void>;
}
