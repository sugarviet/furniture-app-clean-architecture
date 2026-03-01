import { IsString, IsNumber, IsEnum, IsArray, IsOptional, IsBoolean } from 'class-validator';
import { FurnitureCategory, FurnitureMaterial } from '../../domain/entities/Furniture';

export class CreateFurnitureDTO {
  @IsString()
  name: string;

  @IsString()
  description: string;

  @IsNumber()
  price: number;

  @IsEnum(FurnitureCategory)
  category: FurnitureCategory;

  @IsEnum(FurnitureMaterial)
  material: FurnitureMaterial;

  @IsNumber()
  width: number;

  @IsNumber()
  height: number;

  @IsNumber()
  depth: number;

  @IsString()
  unit: 'cm' | 'inches';

  @IsArray()
  @IsString({ each: true })
  images: string[];

  @IsBoolean()
  inStock: boolean;
}

export class UpdateFurnitureDTO {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsNumber()
  price?: number;

  @IsOptional()
  @IsEnum(FurnitureCategory)
  category?: FurnitureCategory;

  @IsOptional()
  @IsEnum(FurnitureMaterial)
  material?: FurnitureMaterial;

  @IsOptional()
  @IsNumber()
  width?: number;

  @IsOptional()
  @IsNumber()
  height?: number;

  @IsOptional()
  @IsNumber()
  depth?: number;

  @IsOptional()
  @IsString()
  unit?: 'cm' | 'inches';

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  images?: string[];

  @IsOptional()
  @IsBoolean()
  inStock?: boolean;
}

export class FurnitureResponseDTO {
  id: string;
  name: string;
  description: string;
  price: number;
  category: FurnitureCategory;
  material: FurnitureMaterial;
  dimensions: {
    width: number;
    height: number;
    depth: number;
    unit: 'cm' | 'inches';
  };
  images: string[];
  inStock: boolean;
  createdAt: Date;
  updatedAt: Date;
}
