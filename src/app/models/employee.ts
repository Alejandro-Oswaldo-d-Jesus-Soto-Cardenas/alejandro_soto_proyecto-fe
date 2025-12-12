
// Usuario completo (GET)
export interface Employee { 
    id?: number;
    name: string; 
    surnames: string;
    phoneNum: number;
    docType: string;
    docNum: string;
    position: string;
    salary: number;
    employedAt: Date;
    status: boolean; 
}
// Usuario para crear (POST)
export interface CreateEmployee {
    name: string; 
    surnames: string;
    phoneNum: number;
    docType: string;
    docNum: string;
    position: string;
    salary: number;
    employedAt: Date;
    status: boolean; 
}
