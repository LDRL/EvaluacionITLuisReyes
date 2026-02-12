// Info about an Client in the API
export interface ApiClient {
    id: number;
    nombre:string;
    apellido:string;
    telefono:string;
    email: string;
}

export interface ApiResponse {
    msg: string;
    data: ApiClient[]; //Todo cambiar a data cuando en la api mande data en ves de marcas
    total: number;
    currentPage: number;
}

/// Manejo en el frontend
export interface Client {
    id:number;
    name: string;
    lastName: string;
    phone: string;    
    email: string;
}

export const ClientEmptyState: Client = {
    id: 0,
    name: '',
    lastName: '',
    phone: '',
    email: '',
}

export type ClientList = Array<Client>

/// Slice 
export interface ClientState {
    currentClient: Client | null;
    search: string;
}

export const EmptyClientState: ClientState = {
    currentClient: null,
    search: ''
};