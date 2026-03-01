# Furniture App - Development Rules & Guidelines

## Architecture Rules

### 1. Clean Architecture Principles
- **Domain Layer**: Never depends on other layers or external frameworks
- **Application Layer**: Can only depend on Domain layer
- **Infrastructure Layer**: Can implement interfaces from Domain and Application layers
- **Presentation Layer**: Can only depend on Application layer through DI container
- **Dependency Direction**: Always points inward (Infrastructure → Application → Domain)

### 2. Component Rules
- **Default to Server Components**: Use Next.js App Router server components by default
- **Client Components**: Must include `"use client"` directive explicitly at the top
- **No Business Logic in Components**: All business logic must be in use cases or services
- **Single Responsibility**: Each component should have one clear purpose

### 3. Data Access Rules
- **Repository Pattern**: All data access must go through repository interfaces
- **Use Cases**: Business logic must be implemented in use cases
- **No Direct Data Fetching**: Never fetch data directly in React components
- **Dependency Injection**: Use DI container for all dependencies

### 4. Feature Organization
- **Feature Isolation**: Each feature is a bounded context
- **No Cross-Feature Imports**: Features should not import from other features
- **Shared Utilities**: Use `src/shared/` for reusable logic
- **Feature Structure**: Each feature contains its own entities, use cases, and UI

## Code Structure Rules

### 1. File Naming Conventions
```
Components:          PascalCase.tsx        (e.g., FurnitureCard.tsx)
Hooks:               camelCase.ts          (e.g., useFurniture.ts)
Use Cases:           PascalCaseUseCase.ts  (e.g., GetFurnitureUseCase.ts)
DTOs:                PascalCaseDTO.ts      (e.g., FurnitureDTO.ts)
Interfaces:           IInterfaceName.ts     (e.g., IFurnitureRepository.ts)
Entities:             PascalCase.ts         (e.g., Furniture.ts)
Services:             PascalNameService.ts  (e.g., FurnitureService.ts)
```

### 2. Folder Structure
```
src/
├── domain/                    # Core business logic
│   ├── entities/             # Business entities
│   ├── repositories/         # Repository interfaces
│   ├── services/             # Domain service interfaces
│   └── interfaces/           # Domain contracts
├── application/              # Application logic
│   ├── use-cases/           # Business use cases
│   ├── dto/                 # Data transfer objects
│   └── interfaces/          # Application contracts
├── infrastructure/           # External concerns
│   ├── repositories/         # Repository implementations
│   ├── services/             # Service implementations
│   ├── database/            # Database logic
│   └── http/               # API integrations
├── presentation/            # UI layer
│   ├── components/          # React components
│   ├── hooks/              # Custom hooks
│   ├── pages/              # Page components
│   └── providers/          # Context providers
└── shared/                 # Shared utilities
    ├── types/              # Common types
    ├── utils/              # Utility functions
    └── constants/          # Application constants
```

### 3. Import Rules
- **Layer Respect**: Never import from outer layers
- **Type Imports**: Use `import type` for type-only imports
- **Absolute Imports**: Use `@/` alias for internal imports
- **Dependency Injection**: Inject dependencies, don't import them directly

## SEO Rules

### 1. Meta Tags & Metadata
- **Title Tags**: Unique, descriptive titles for each page (50-60 characters)
- **Meta Descriptions**: Compelling descriptions (150-160 characters)
- **Open Graph**: Implement OG tags for social sharing
- **Twitter Cards**: Add Twitter card meta tags
- **Canonical URLs**: Set canonical URLs to prevent duplicate content

### 2. URL Structure
- **Semantic URLs**: Use descriptive, keyword-rich URLs
- **Hyphen Separation**: Use hyphens, not underscores
- **Lowercase URLs**: Always use lowercase
- **Short URLs**: Keep URLs concise and readable
- **No Parameters**: Avoid URL parameters when possible

### 3. Content Optimization
- **Semantic HTML**: Use proper HTML5 semantic tags
- **Heading Structure**: Proper H1-H6 hierarchy (one H1 per page)
- **Image Alt Text**: Descriptive alt text for all images
- **Internal Linking**: Link to related products and categories
- **Content Quality**: Unique, valuable product descriptions

### 4. Technical SEO
- **Structured Data**: Implement schema.org markup for products
- **Sitemap.xml**: Generate and maintain XML sitemap
- **Robots.txt**: Proper robots.txt configuration
- **Page Speed**: Optimize for Core Web Vitals
- **Mobile Friendly**: Responsive design and mobile optimization

### 5. E-commerce Specific SEO
- **Product Pages**: Unique titles and descriptions for each product
- **Category Pages**: Optimized category descriptions and pagination
- **Breadcrumb Navigation**: Implement breadcrumbs for navigation
- **Product Reviews**: Include review schema markup
- **Price Schema**: Use price and availability schema

### 6. SEO Implementation Examples

#### ✅ Correct SEO Implementation
```typescript
// app/products/[id]/page.tsx
import { Metadata } from 'next';
import { GetFurnitureByIdUseCase } from '@/application/use-cases/GetFurnitureByIdUseCase';

interface ProductPageProps {
  params: { id: string };
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const useCase = container.get(GetFurnitureByIdUseCase);
  const product = await useCase.execute(params.id);
  
  return {
    title: `${product.name} | Furniture Store`,
    description: product.description.substring(0, 160),
    openGraph: {
      title: product.name,
      description: product.description,
      images: product.images,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      images: product.images,
    },
    alternates: {
      canonical: `/products/${params.id}`,
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const useCase = container.get(GetFurnitureByIdUseCase);
  const product = await useCase.execute(params.id);
  
  return (
    <div>
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <img 
        src={product.images[0]} 
        alt={`${product.name} - ${product.material} ${product.category}`}
      />
      {/* Product structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org/",
            "@type": "Product",
            "name": product.name,
            "description": product.description,
            "image": product.images,
            "offers": {
              "@type": "Offer",
              "price": product.price,
              "priceCurrency": "USD",
              "availability": product.inStock ? "InStock" : "OutOfStock"
            }
          })
        }}
      />
    </div>
  );
}
```

#### ❌ Incorrect SEO Implementation
```typescript
// AVOID: Missing SEO optimization
export default function ProductPage({ params }: { params: { id: string } }) {
  const [product, setProduct] = useState(null);
  
  useEffect(() => {
    fetch(`/api/products/${params.id}`) // Client-side fetching
      .then(res => res.json())
      .then(setProduct);
  }, [params.id]);
  
  return (
    <div>
      <img src={product?.image} /> {/* Missing alt text */}
      <div>{product?.name}</div> {/* No semantic HTML */}
    </div>
  );
}
```

### 7. SEO Checklist
- [ ] Unique title tags for all pages
- [ ] Meta descriptions for all pages
- [ ] Open Graph tags implemented
- [ ] Twitter Card tags implemented
- [ ] Canonical URLs set
- [ ] Structured data for products
- [ ] Image alt text for all images
- [ ] Proper heading hierarchy
- [ ] Semantic HTML structure
- [ ] Internal linking strategy
- [ ] XML sitemap generated
- [ ] Robots.txt configured
- [ ] Page speed optimized
- [ ] Mobile responsive design
- [ ] Breadcrumb navigation
- [ ] Review schema markup
- [ ] Price and availability schema

## Performance Rules

### 1. Caching Strategy
- **Repository Caching**: Implement caching at repository level
- **Use Case Caching**: Cache expensive operations in use cases
- **Component Memoization**: Use React.memo for expensive components
- **Data Fetching**: Use Next.js caching mechanisms when possible

### 2. Bundle Optimization
- **Dynamic Imports**: Use for heavy components and libraries
- **Tree Shaking**: Import only what you need
- **Code Splitting**: Split by routes and features
- **Avoid Large Dependencies**: Prefer smaller, focused packages

### 3. Runtime Performance
- **Server Components**: Use for static content and data fetching
- **Client Components**: Only for interactivity
- **Avoid useEffect**: Use only when absolutely necessary
- **Prefer async/await**: Over Promise.then() chains

## Code Quality Rules

### 1. TypeScript
- **Strict Mode**: Always use strict TypeScript
- **Type Safety**: Avoid `any` and `as` assertions
- **Interface Segregation**: Keep interfaces small and focused
- **Null Safety**: Handle null/undefined explicitly

### 2. Error Handling
- **Explicit Errors**: Throw meaningful errors in use cases
- **Error Boundaries**: Use React error boundaries
- **Graceful Degradation**: Provide fallbacks for failed operations
- **Logging**: Log errors appropriately for debugging

### 3. Testing
- **Unit Tests**: Test use cases and services
- **Integration Tests**: Test repository implementations
- **Component Tests**: Test UI components
- **Mock Dependencies**: Use dependency injection for testing

## Security Rules

### 1. Data Validation
- **DTO Validation**: Use class-validator for all inputs
- **Sanitization**: Sanitize user inputs
- **Type Checking**: Validate data types at boundaries
- **SQL Injection**: Use parameterized queries (when using database)

### 2. Authentication & Authorization
- **Session Management**: Secure session handling
- **Role-Based Access**: Implement proper authorization
- **API Security**: Secure API endpoints
- **Data Exposure**: Never expose sensitive data

## Development Workflow Rules

### 1. When Adding New Features
1. **Domain First**: Define entities and interfaces
2. **Use Cases**: Implement business logic
3. **Infrastructure**: Implement repositories and services
4. **Presentation**: Create UI components
5. **DI Registration**: Register dependencies in container
6. **Testing**: Write tests for all layers

### 2. When Refactoring
- **Preserve Boundaries**: Maintain architecture separation
- **Improve Separation**: Reduce coupling between layers
- **Incremental Changes**: Make small, testable changes
- **Backward Compatibility**: Don't break existing APIs

### 3. Code Review Checklist
- [ ] Architecture boundaries are respected
- [ ] Dependencies are properly injected
- [ ] Error handling is implemented
- [ ] Tests are written
- [ ] Performance considerations are addressed
- [ ] Security rules are followed
- [ ] Code follows naming conventions

## Specific Technology Rules

### 1. Next.js
- **App Router**: Use App Router conventions
- **Server Actions**: Use for mutations
- **Metadata**: Implement proper SEO metadata
- **Static Generation**: Use ISR when appropriate

### 2. React
- **Hooks Rules**: Follow Rules of Hooks
- **State Management**: Use appropriate state management
- **Props Drilling**: Avoid excessive prop drilling
- **Component Composition**: Prefer composition over inheritance

### 3. Inversify (Dependency Injection)
- **Decorators**: Use @injectable() and @inject()
- **Type Imports**: Use type imports for decorated classes
- **Singleton Scope**: Use for services and repositories
- **Transient Scope**: Use for use cases

## Anti-Patterns to Avoid

### 1. Architecture Violations
- ❌ Importing infrastructure directly in domain
- ❌ Business logic in presentation layer
- ❌ Direct database access in components
- ❌ Circular dependencies between layers

### 2. Performance Issues
- ❌ Unnecessary re-renders
- ❌ Large bundle sizes
- ❌ Inefficient data fetching
- ❌ Memory leaks in components

### 3. Code Quality Issues
- ❌ Missing error handling
- ❌ Hard-coded values
- ❌ Inconsistent naming
- ❌ Missing tests

## Examples

### ✅ Correct Implementation
```typescript
// Use Case
@injectable()
export class GetFurnitureUseCase {
  constructor(@inject('IFurnitureRepository') private repository: IFurnitureRepository) {}
  
  async execute(id: string): Promise<Furniture> {
    const furniture = await this.repository.findById(id);
    if (!furniture) {
      throw new Error('Furniture not found');
    }
    return furniture;
  }
}

// Component
'use client';
export default function FurnitureCard({ furniture }: { furniture: Furniture }) {
  return <div>{furniture.name}</div>;
}
```

### ❌ Incorrect Implementation
```typescript
// Business logic in component - AVOID
export default function FurnitureCard({ id }: { id: string }) {
  const [furniture, setFurniture] = useState<Furniture | null>(null);
  
  useEffect(() => {
    fetch(`/api/furniture/${id}`) // Direct fetching - AVOID
      .then(res => res.json())
      .then(setFurniture);
  }, [id]);
  
  return furniture ? <div>{furniture.name}</div> : null;
}
```

## Enforcement

These rules should be enforced through:
- **ESLint Rules**: Custom rules for architecture violations
- **TypeScript Configuration**: Strict settings
- **Code Reviews**: Manual review process
- **Automated Testing**: CI/CD pipeline checks
- **Documentation**: Regular team training

Remember: These rules exist to maintain code quality, scalability, and developer productivity. They should be followed consistently but can be evolved as the project grows.
