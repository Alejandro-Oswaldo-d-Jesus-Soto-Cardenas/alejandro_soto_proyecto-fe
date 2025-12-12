// src/app/models/product.model.ts
export interface Product {
  id?: number;
  name: string;
  category: string;
  stock: number;
  unitPrice: number;
  status: boolean;
  createdAt?: Date;
  updatedAt?: Date;
  volumeMl?: number;
  alcoholPercentage?: number;
  image?: string;
  description?: string;
  price?: number;
}