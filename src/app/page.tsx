'use client';

import { DependencyProvider, useDependencies } from '../presentation/providers/DependencyProvider';
import { useFurniture } from '../presentation/hooks/useFurniture';
import FurnitureList from '../presentation/components/FurnitureList';

function HomePage() {
  const { getAllFurnitureUseCase, getFurnitureByIdUseCase } = useDependencies();
  const { furniture, loading, error, loadFurnitureById } = useFurniture(
    getAllFurnitureUseCase,
    getFurnitureByIdUseCase
  );

  const handleViewDetails = async (id: string) => {
    await loadFurnitureById(id);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <h1 className="text-2xl font-bold text-gray-900">Furniture Store</h1>
            <nav className="flex space-x-8">
              <a href="#" className="text-gray-700 hover:text-gray-900">Home</a>
              <a href="#" className="text-gray-700 hover:text-gray-900">Categories</a>
              <a href="#" className="text-gray-700 hover:text-gray-900">About</a>
              <a href="#" className="text-gray-700 hover:text-gray-900">Contact</a>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Furniture</h2>
          <p className="text-gray-600">Discover our collection of high-quality furniture pieces</p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        <FurnitureList
          furniture={furniture}
          onViewDetails={handleViewDetails}
          loading={loading}
        />
      </main>
    </div>
  );
}

export default function Home() {
  return (
    <DependencyProvider>
      <HomePage />
    </DependencyProvider>
  );
}
