// Info about an Conductor in the API
export interface ApiConductor {
    id: number;
    nombre:string;
    apellido:string;
    telefono:string;
    estado: string;
    tipo: string;
}

export interface ApiResponse {
    msg: string;
    data: ApiConductor[]; //Todo cambiar a data cuando en la api mande data en ves de marcas
    total: number;
    currentPage: number;
}

/// Manejo en el frontend
export interface Conductor {
    id:number;
    name: string;
    lastName: string;
    phone: string;    
    state: string;    
    type: string;

}

export const ConductorEmptyState: Conductor = {
    id: 0,
    name: '',
    lastName: '',
    phone: '',
    state: '',
    type: '',
}

export type ConductorList = Array<Conductor>

/// Slice 
export interface ConductorState {
    currentConductor: Conductor | null;
    search: string;
}

export const EmptyConductorState: ConductorState = {
    currentConductor: null,
    search: ''
};