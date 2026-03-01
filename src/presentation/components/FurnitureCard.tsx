import { Furniture } from '../../domain/entities/Furniture';

interface FurnitureCardProps {
  furniture: Furniture;
  onViewDetails: (id: string) => void;
}

export default function FurnitureCard({ furniture, onViewDetails }: FurnitureCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="relative h-48 bg-gray-200">
        {furniture.images.length > 0 ? (
          <img
            src={furniture.images[0]}
            alt={furniture.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            No Image
          </div>
        )}
        {!furniture.inStock && (
          <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-sm">
            Out of Stock
          </div>
        )}
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">{furniture.name}</h3>
        <p className="text-gray-600 text-sm mb-2 line-clamp-2">{furniture.description}</p>
        
        <div className="flex items-center justify-between mb-3">
          <span className="text-xl font-bold text-green-600">
            ${furniture.price.toFixed(2)}
          </span>
          <span className="text-sm text-gray-500 capitalize">
            {furniture.category}
          </span>
        </div>
        
        <div className="flex items-center text-sm text-gray-500 mb-3">
          <span className="capitalize">{furniture.material}</span>
          <span className="mx-2">•</span>
          <span>
            {furniture.dimensions.width}×{furniture.dimensions.height}×{furniture.dimensions.depth} {furniture.dimensions.unit}
          </span>
        </div>
        
        <button
          onClick={() => onViewDetails(furniture.id)}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition-colors duration-200"
          disabled={!furniture.inStock}
        >
          {furniture.inStock ? 'View Details' : 'Out of Stock'}
        </button>
      </div>
    </div>
  );
}
