import { IFurnitureRepository } from '../../domain/repositories/IFurnitureRepository';
import { Furniture } from '../../domain/entities/Furniture';

export class GetFurnitureByIdUseCase {
  constructor(private furnitureRepository: IFurnitureRepository) {}

  async execute(id: string): Promise<Furniture> {
    try {
      const furniture = await this.furnitureRepository.findById(id);
      if (!furniture) {
        throw new Error('Furniture not found');
      }
      return furniture;
    } catch (error) {
      throw new Error(`Failed to get furniture by id: ${error}`);
    }
  }
}
