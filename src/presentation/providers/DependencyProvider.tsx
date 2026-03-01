'use client';

import { createContext, useContext, ReactNode } from 'react';
import { Container } from 'inversify';
import { IFurnitureRepository } from '../../domain/repositories/IFurnitureRepository';
import { IUserRepository } from '../../domain/repositories/IUserRepository';
import { IOrderRepository } from '../../domain/repositories/IOrderRepository';
import { IFurnitureService } from '../../domain/services/IFurnitureService';
import { GetAllFurnitureUseCase } from '../../application/use-cases/GetAllFurnitureUseCase';
import { GetFurnitureByIdUseCase } from '../../application/use-cases/GetFurnitureByIdUseCase';
import { CreateFurnitureUseCase } from '../../application/use-cases/CreateFurnitureUseCase';
import { FurnitureRepository } from '../../infrastructure/repositories/FurnitureRepository';
import { UserRepository } from '../../infrastructure/repositories/UserRepository';
import { OrderRepository } from '../../infrastructure/repositories/OrderRepository';
import { FurnitureService } from '../../infrastructure/services/FurnitureService';

interface DependencyContextType {
  container: Container;
  getAllFurnitureUseCase: GetAllFurnitureUseCase;
  getFurnitureByIdUseCase: GetFurnitureByIdUseCase;
  createFurnitureUseCase: CreateFurnitureUseCase;
}

const DependencyContext = createContext<DependencyContextType | null>(null);

export function useDependencies() {
  const context = useContext(DependencyContext);
  if (!context) {
    throw new Error('useDependencies must be used within a DependencyProvider');
  }
  return context;
}

interface DependencyProviderProps {
  children: ReactNode;
}

export function DependencyProvider({ children }: DependencyProviderProps) {
  const container = new Container();

  // Repository bindings
  container.bind<IFurnitureRepository>('IFurnitureRepository').to(FurnitureRepository).inSingletonScope();
  container.bind<IUserRepository>('IUserRepository').to(UserRepository).inSingletonScope();
  container.bind<IOrderRepository>('IOrderRepository').to(OrderRepository).inSingletonScope();

  // Service bindings
  container.bind<IFurnitureService>('IFurnitureService').to(FurnitureService).inSingletonScope();

  // Use case bindings
  container.bind(GetAllFurnitureUseCase).toDynamicValue(() => {
    const repository = container.get<IFurnitureRepository>('IFurnitureRepository');
    return new GetAllFurnitureUseCase(repository);
  });

  container.bind(GetFurnitureByIdUseCase).toDynamicValue(() => {
    const repository = container.get<IFurnitureRepository>('IFurnitureRepository');
    return new GetFurnitureByIdUseCase(repository);
  });

  container.bind(CreateFurnitureUseCase).toDynamicValue(() => {
    const repository = container.get<IFurnitureRepository>('IFurnitureRepository');
    return new CreateFurnitureUseCase(repository);
  });

  const getAllFurnitureUseCase = container.get(GetAllFurnitureUseCase);
  const getFurnitureByIdUseCase = container.get(GetFurnitureByIdUseCase);
  const createFurnitureUseCase = container.get(CreateFurnitureUseCase);

  const value: DependencyContextType = {
    container,
    getAllFurnitureUseCase,
    getFurnitureByIdUseCase,
    createFurnitureUseCase
  };

  return (
    <DependencyContext.Provider value={value}>
      {children}
    </DependencyContext.Provider>
  );
}
