import { injectable } from 'inversify';
import { IFurnitureRepository } from '../../domain/repositories/IFurnitureRepository';
import { Furniture, FurnitureCategory } from '../../domain/entities/Furniture';
import { sampleFurniture } from '../../shared/utils/seedData';

@injectable()
export class FurnitureRepository implements IFurnitureRepository {
  private furniture: Furniture[] = [];

  constructor() {
    this.initializeSampleData();
  }

  private initializeSampleData() {
    this.furniture = sampleFurniture.map(data => ({
      ...data,
      id: Math.random().toString(36).substring(7),
      createdAt: new Date(),
      updatedAt: new Date()
    }));
  }

  async findById(id: string): Promise<Furniture | null> {
    return this.furniture.find(f => f.id === id) || null;
  }

  async findAll(): Promise<Furniture[]> {
    return this.furniture;
  }

  async findByCategory(category: FurnitureCategory): Promise<Furniture[]> {
    return this.furniture.filter(f => f.category === category);
  }

  async search(query: string): Promise<Furniture[]> {
    const lowercaseQuery = query.toLowerCase();
    return this.furniture.filter(f => 
      f.name.toLowerCase().includes(lowercaseQuery) ||
      f.description.toLowerCase().includes(lowercaseQuery)
    );
  }

  async create(furnitureData: Omit<Furniture, 'id' | 'createdAt' | 'updatedAt'>): Promise<Furniture> {
    const furniture: Furniture = {
      ...furnitureData,
      id: Math.random().toString(36).substring(7),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    this.furniture.push(furniture);
    return furniture;
  }

  async update(id: string, furnitureData: Partial<Furniture>): Promise<Furniture> {
    const index = this.furniture.findIndex(f => f.id === id);
    if (index === -1) {
      throw new Error('Furniture not found');
    }

    const updatedFurniture = {
      ...this.furniture[index],
      ...furnitureData,
      updatedAt: new Date()
    };

    this.furniture[index] = updatedFurniture;
    return updatedFurniture;
  }

  async delete(id: string): Promise<void> {
    const index = this.furniture.findIndex(f => f.id === id);
    if (index === -1) {
      throw new Error('Furniture not found');
    }
    
    this.furniture.splice(index, 1);
  }
}
