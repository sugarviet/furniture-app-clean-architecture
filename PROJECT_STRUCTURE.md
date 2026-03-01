# Furniture App - Project Structure

## Overview

This document outlines the complete project structure of the Furniture App, a Next.js v16 application built with clean architecture principles.

## Root Directory Structure

```
furniture-app/
├── .git/                          # Git version control
├── .windsurf/                     # Windsurf IDE configuration
├── .next/                         # Next.js build output
├── node_modules/                  # npm dependencies
├── public/                        # Static assets
├── src/                           # Source code
├── .gitignore                     # Git ignore file
├── README.md                      # Project documentation
├── eslint.config.mjs              # ESLint configuration
├── next-env.d.ts                  # Next.js TypeScript types
├── next.config.ts                 # Next.js configuration
├── package-lock.json              # npm lock file
├── package.json                   # npm package configuration
├── postcss.config.mjs             # PostCSS configuration
└── tsconfig.json                  # TypeScript configuration
```

## Source Code Structure (`src/`)

```
src/
├── application/                   # Application Layer
│   ├── dto/                      # Data Transfer Objects
│   │   └── FurnitureDTO.ts       # Furniture validation DTOs
│   ├── interfaces/               # Application interfaces
│   └── use-cases/                # Business logic use cases
│       ├── CreateFurnitureUseCase.ts
│       ├── GetAllFurnitureUseCase.ts
│       └── GetFurnitureByIdUseCase.ts
├── domain/                       # Domain Layer (Core Business Logic)
│   ├── entities/                 # Business entities
│   │   ├── Furniture.ts         # Furniture entity
│   │   ├── Order.ts              # Order entity
│   │   └── User.ts               # User entity
│   ├── interfaces/               # Domain interfaces
│   ├── repositories/             # Repository interfaces
│   │   ├── IFurnitureRepository.ts
│   │   ├── IOrderRepository.ts
│   │   └── IUserRepository.ts
│   └── services/                 # Domain service interfaces
│       └── IFurnitureService.ts
├── infrastructure/               # Infrastructure Layer
│   ├── database/                # Database related code
│   ├── http/                     # HTTP client implementations
│   ├── repositories/             # Repository implementations
│   │   ├── FurnitureRepository.ts
│   │   ├── OrderRepository.ts
│   │   └── UserRepository.ts
│   └── services/                 # Service implementations
│       └── FurnitureService.ts
├── presentation/                 # Presentation Layer (UI)
│   ├── components/              # React components
│   │   ├── FurnitureCard.tsx    # Individual furniture card
│   │   └── FurnitureList.tsx    # Furniture list component
│   ├── hooks/                   # Custom React hooks
│   │   └── useFurniture.ts      # Furniture data hook
│   ├── pages/                   # Next.js pages
│   ├── providers/               # React context providers
│   │   └── DependencyProvider.tsx # DI container provider
│   └── pages/                   # Page components
├── shared/                       # Shared utilities
│   ├── constants/               # Application constants
│   ├── types/                   # Shared TypeScript types
│   └── utils/                   # Utility functions
│       ├── formatCurrency.ts    # Currency formatting
│       └── seedData.ts          # Sample data
└── app/                         # Next.js App Router
    ├── layout.tsx               # Root layout
    └── page.tsx                 # Home page
```

## Clean Architecture Layers

### 1. Domain Layer (`src/domain/`)
**Purpose**: Contains core business logic and entities, independent of external concerns.

- **Entities**: Core business objects (Furniture, User, Order)
- **Repositories**: Abstract interfaces for data access
- **Services**: Domain business logic interfaces
- **Interfaces**: Domain-specific contracts

### 2. Application Layer (`src/application/`)
**Purpose**: Orchestrates domain objects to fulfill application use cases.

- **Use Cases**: Application-specific business logic
- **DTOs**: Data Transfer Objects for validation and transformation
- **Interfaces**: Application-specific contracts

### 3. Infrastructure Layer (`src/infrastructure/`)
**Purpose**: Implements interfaces defined in other layers and handles external concerns.

- **Repositories**: Concrete implementations of domain repositories
- **Services**: Concrete implementations of domain services
- **Database**: Data persistence logic
- **HTTP**: External API integrations

### 4. Presentation Layer (`src/presentation/`)
**Purpose**: Handles user interface and user interaction.

- **Components**: React UI components
- **Hooks**: Custom React hooks for state management
- **Pages**: Next.js page components
- **Providers**: Context providers for dependency injection

### 5. Shared Layer (`src/shared/`)
**Purpose**: Contains utilities and types shared across layers.

- **Types**: Common TypeScript types
- **Utils**: Utility functions
- **Constants**: Application constants

## Key Files and Their Responsibilities

### Configuration Files
- **`tsconfig.json`**: TypeScript configuration with decorator support
- **`next.config.ts`**: Next.js configuration
- **`package.json`**: Dependencies and scripts
- **`eslint.config.mjs`**: Code linting rules

### Core Application Files
- **`src/app/page.tsx`**: Main application page
- **`src/presentation/providers/DependencyProvider.tsx`**: DI container setup
- **`src/shared/utils/seedData.ts`**: Sample furniture data
- **`src/domain/entities/Furniture.ts`**: Core furniture entity

### Component Files
- **`src/presentation/components/FurnitureCard.tsx`**: Individual furniture display
- **`src/presentation/components/FurnitureList.tsx`**: Grid of furniture items
- **`src/presentation/hooks/useFurniture.ts`**: Furniture data management

### Business Logic Files
- **`src/application/use-cases/`**: Business logic implementations
- **`src/infrastructure/repositories/`**: Data access implementations
- **`src/domain/repositories/`**: Data access interfaces

## Technology Stack

- **Framework**: Next.js v16 with App Router
- **Language**: TypeScript with strict mode
- **Styling**: Tailwind CSS
- **Dependency Injection**: Inversify
- **Validation**: class-validator
- **Data Transformation**: class-transformer
- **Architecture**: Clean Architecture principles

## Data Flow

1. **UI Layer** → **Use Cases** → **Domain Logic** → **Infrastructure** → **Data Source**
2. **Dependency Injection** manages all dependencies through the `DependencyProvider`
3. **Type Safety** is maintained throughout all layers
4. **Separation of Concerns** ensures each layer has a single responsibility

## Development Guidelines

1. **Domain Layer**: Never depends on other layers
2. **Application Layer**: Can depend on Domain layer
3. **Infrastructure Layer**: Can implement interfaces from Domain and Application layers
4. **Presentation Layer**: Can depend on Application layer through DI container
5. **Shared Layer**: Contains utilities that can be used by any layer

## File Naming Conventions

- **Components**: PascalCase with `.tsx` extension
- **Hooks**: camelCase with `.ts` extension, prefixed with `use`
- **Use Cases**: PascalCase with `.ts` extension, suffixed with `UseCase`
- **DTOs**: PascalCase with `.ts` extension, suffixed with `DTO`
- **Interfaces**: PascalCase with `.ts` extension, prefixed with `I`
- **Utilities**: camelCase with `.ts` extension

## Dependencies

- **@inversify**: Dependency injection container
- **class-validator**: DTO validation
- **class-transformer**: Data transformation
- **reflect-metadata**: Decorator metadata
- **@prisma/client**: Database ORM (ready for integration)
- **prisma**: Database schema management
- **axios**: HTTP client (for API integrations)
