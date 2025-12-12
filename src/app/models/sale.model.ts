export interface SaleRequest {
  clientId: number;
  employeeId: number;       
  paymentMethod: string;
  products: {
    productId: number;
    name: string;
    amount: number;
  }[];
}

export interface ProductDetail {
  productId: number;
  name: string;
  unitPrice: number;
  amount: number;
  subtotal: number;
}

export interface SaleResponse {
  saleId: number;
  saleDate: string;
  total: number;
  status: string;

  paymentMethod: {
    paymentMethodId: number;
    name: string;
    description: string;
    extraCharges: number;
  }

  client: {
    clientId: number;
    docNum: string;
    name: string;
    surnames: string;
  };

  employee: {
    employeeId: number;
    docNum: string;
    name: string;
    surnames: string;
  };

  products: ProductDetail[];
}
