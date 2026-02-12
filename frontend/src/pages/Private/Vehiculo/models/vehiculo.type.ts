// Info about an Vehiculo in the API
// Lo que viene del backend y se maneja tanto en el frontend
export interface Vehiculo {
  id?: number; 
  placa: string;
  capacidad_m3: number;
  consumo_combustible_km: number;
  costo_depreciacion_km: number;
  tipo_carga: string;
  region_actual: string;
  disponible: boolean;
}

export interface ApiResponse {
    msg: string;
    data: Vehiculo[]; //Todo cambiar a data cuando en la api mande data en ves de marcas
    total: number;
    currentPage: number;
}

export const VehiculoEmptyState: Vehiculo = {
    id: 0,
    placa: '',
    capacidad_m3: 0,
    consumo_combustible_km: 0,
    costo_depreciacion_km: 0,
    tipo_carga:'',
    region_actual:'',
    disponible: true
}

export type VehiculoList = Array<Vehiculo>

/// Slice 
export interface VehiculoState {
    currentVehiculo: Vehiculo | null;
    search: string;
}

export const EmptyVehiculoState: VehiculoState = {
    currentVehiculo: null,
    search: ''
};