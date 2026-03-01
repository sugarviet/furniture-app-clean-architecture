import { injectable, inject } from 'inversify';
import { IFurnitureService } from '../../domain/services/IFurnitureService';
import type { IFurnitureRepository } from '../../domain/repositories/IFurnitureRepository';
import { Furniture, FurnitureCategory } from '../../domain/entities/Furniture';

@injectable()
export class FurnitureService implements IFurnitureService {
  constructor(@inject('IFurnitureRepository') private furnitureRepository: IFurnitureRepository) {}

  async getFurnitureById(id: string): Promise<Furniture> {
    const furniture = await this.furnitureRepository.findById(id);
    if (!furniture) {
      throw new Error('Furniture not found');
    }
    return furniture;
  }

  async getAllFurniture(): Promise<Furniture[]> {
    return await this.furnitureRepository.findAll();
  }

  async getFurnitureByCategory(category: FurnitureCategory): Promise<Furniture[]> {
    return await this.furnitureRepository.findByCategory(category);
  }

  async searchFurniture(query: string): Promise<Furniture[]> {
    return await this.furnitureRepository.search(query);
  }

  async checkAvailability(furnitureId: string): Promise<boolean> {
    const furniture = await this.furnitureRepository.findById(furnitureId);
    return furniture ? furniture.inStock : false;
  }
}
