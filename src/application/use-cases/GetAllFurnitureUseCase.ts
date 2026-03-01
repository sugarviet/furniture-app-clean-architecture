import { IFurnitureRepository } from '../../domain/repositories/IFurnitureRepository';
import { Furniture } from '../../domain/entities/Furniture';

export class GetAllFurnitureUseCase {
  constructor(private furnitureRepository: IFurnitureRepository) {}

  async execute(): Promise<Furniture[]> {
    try {
      return await this.furnitureRepository.findAll();
    } catch (error) {
      throw new Error(`Failed to get all furniture: ${error}`);
    }
  }
}
