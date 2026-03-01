import { Furniture } from '../../domain/entities/Furniture';
import FurnitureCard from './FurnitureCard';

interface FurnitureListProps {
  furniture: Furniture[];
  onViewDetails: (id: string) => void;
  loading?: boolean;
}

export default function FurnitureList({ furniture, onViewDetails, loading }: FurnitureListProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[...Array(8)].map((_, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden animate-pulse">
            <div className="h-48 bg-gray-200"></div>
            <div className="p-4">
              <div className="h-4 bg-gray-200 rounded mb-2"></div>
              <div className="h-3 bg-gray-200 rounded mb-2"></div>
              <div className="h-3 bg-gray-200 rounded mb-3"></div>
              <div className="h-8 bg-gray-200 rounded"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (furniture.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500 text-lg">No furniture found</div>
        <p className="text-gray-400 mt-2">Try adjusting your search or filters</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {furniture.map((item) => (
        <FurnitureCard
          key={item.id}
          furniture={item}
          onViewDetails={onViewDetails}
        />
      ))}
    </div>
  );
}
