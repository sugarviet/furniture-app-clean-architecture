# Furniture App - Next.js v16 with Clean Architecture

A modern furniture e-commerce application built with Next.js v16 and TypeScript, following clean architecture principles.

## Architecture Overview

This project implements clean architecture with the following layers:

### Domain Layer (`src/domain/`)
- **Entities**: Core business objects (Furniture, User, Order)
- **Repositories**: Abstract interfaces for data access
- **Services**: Domain business logic interfaces
- **Interfaces**: Domain-specific contracts

### Application Layer (`src/application/`)
- **Use Cases**: Application-specific business logic
- **DTOs**: Data Transfer Objects for validation and transformation
- **Interfaces**: Application-specific contracts

### Infrastructure Layer (`src/infrastructure/`)
- **Repositories**: Concrete implementations of domain repositories
- **Services**: Concrete implementations of domain services
- **Database**: Data persistence logic
- **HTTP**: External API integrations

### Presentation Layer (`src/presentation/`)
- **Components**: React UI components
- **Hooks**: Custom React hooks for state management
- **Pages**: Next.js page components
- **Providers**: Context providers for dependency injection

### Shared Layer (`src/shared/`)
- **Types**: Common TypeScript types
- **Utils**: Utility functions
- **Constants**: Application constants

## Tech Stack

- **Framework**: Next.js v16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Dependency Injection**: Inversify
- **Validation**: class-validator
- **Data Transformation**: class-transformer

## Getting Started

First, install dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
src/
├── domain/                 # Core business logic
│   ├── entities/          # Business entities
│   ├── repositories/      # Repository interfaces
│   ├── services/          # Service interfaces
│   └── interfaces/        # Domain contracts
├── application/            # Application logic
│   ├── use-cases/         # Use case implementations
│   ├── dto/              # Data transfer objects
│   └── interfaces/        # Application contracts
├── infrastructure/        # External concerns
│   ├── repositories/      # Repository implementations
│   ├── services/          # Service implementations
│   ├── database/          # Database logic
│   └── http/             # API integrations
├── presentation/          # UI layer
│   ├── components/        # React components
│   ├── hooks/            # Custom hooks
│   ├── pages/            # Page components
│   └── providers/        # Context providers
└── shared/               # Shared utilities
    ├── types/            # Common types
    ├── utils/            # Utility functions
    └── constants/        # Constants
```

## Key Features

- **Clean Architecture**: Separation of concerns with dependency inversion
- **Type Safety**: Full TypeScript implementation
- **Dependency Injection**: Inversify container for managing dependencies
- **Responsive Design**: Tailwind CSS for modern UI
- **Sample Data**: Pre-populated with furniture items for demonstration

## Development

### Adding New Features

1. **Domain**: Define entities and interfaces in `src/domain/`
2. **Application**: Create use cases in `src/application/use-cases/`
3. **Infrastructure**: Implement repositories in `src/infrastructure/repositories/`
4. **Presentation**: Create components in `src/presentation/components/`
5. **DI Container**: Register new dependencies in `DependencyProvider`

### Running Tests

```bash
npm run test
```

### Building for Production

```bash
npm run build
npm start
```

## Learn More

To learn more about the technologies used:

- [Next.js Documentation](https://nextjs.org/docs)
- [Clean Architecture](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [Inversify](https://github.com/inversify/InversifyJS)
- [Tailwind CSS](https://tailwindcss.com/docs)
