import { useState, useEffect } from 'react';
import { Furniture } from '../../domain/entities/Furniture';
import { GetAllFurnitureUseCase } from '../../application/use-cases/GetAllFurnitureUseCase';
import { GetFurnitureByIdUseCase } from '../../application/use-cases/GetFurnitureByIdUseCase';

export function useFurniture(
  getAllUseCase: GetAllFurnitureUseCase,
  getByIdUseCase: GetFurnitureByIdUseCase
) {
  const [furniture, setFurniture] = useState<Furniture[]>([]);
  const [selectedFurniture, setSelectedFurniture] = useState<Furniture | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadAllFurniture = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await getAllUseCase.execute();
      setFurniture(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load furniture');
    } finally {
      setLoading(false);
    }
  };

  const loadFurnitureById = async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      const result = await getByIdUseCase.execute(id);
      setSelectedFurniture(result);
      return result;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load furniture');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const clearSelectedFurniture = () => {
    setSelectedFurniture(null);
  };

  useEffect(() => {
    loadAllFurniture();
  }, []);

  return {
    furniture,
    selectedFurniture,
    loading,
    error,
    loadAllFurniture,
    loadFurnitureById,
    clearSelectedFurniture
  };
}
