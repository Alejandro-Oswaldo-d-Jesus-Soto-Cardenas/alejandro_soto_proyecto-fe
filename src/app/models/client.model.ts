
// Usuario completo (GET)
export interface Client { 
    id?: number;
    name: string; 
    surname: string;
    phone: number;
    docType: string;
    docNum: string;
    date: Date;
    status: boolean; 
}

// Usuario para crear (POST)
export interface CreateClient {
    name: string; 
    surname: string;
    phone: number;
    docType: string;
    docNum: string;
    date: Date;
    status: boolean; 
}
