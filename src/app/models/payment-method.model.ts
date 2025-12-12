// Completo (GET)
export interface PaymentMethod { 
    id?: number;
    name: string; 
    description: string;
    extraCharges: number;
    addedAt: Date;
    status: boolean; 
}

// Crear (POST)
export interface CreatePaymentMethod {
    name: string; 
    description: string;
    extraCharges: number;
    addedAt: Date;
    status: boolean; 
}
