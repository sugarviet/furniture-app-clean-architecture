import { IFurnitureRepository } from '../../domain/repositories/IFurnitureRepository';
import { Furniture } from '../../domain/entities/Furniture';
import { CreateFurnitureDTO } from '../dto/FurnitureDTO';

export class CreateFurnitureUseCase {
  constructor(private furnitureRepository: IFurnitureRepository) {}

  async execute(furnitureData: CreateFurnitureDTO): Promise<Furniture> {
    try {
      const furniture: Omit<Furniture, 'id' | 'createdAt' | 'updatedAt'> = {
        name: furnitureData.name,
        description: furnitureData.description,
        price: furnitureData.price,
        category: furnitureData.category,
        material: furnitureData.material,
        dimensions: {
          width: furnitureData.width,
          height: furnitureData.height,
          depth: furnitureData.depth,
          unit: furnitureData.unit
        },
        images: furnitureData.images,
        inStock: furnitureData.inStock
      };

      return await this.furnitureRepository.create(furniture);
    } catch (error) {
      throw new Error(`Failed to create furniture: ${error}`);
    }
  }
}
