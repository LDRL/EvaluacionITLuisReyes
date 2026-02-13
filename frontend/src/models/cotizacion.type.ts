export interface CotizacionFormData {
  tipo_carga_id: number;
  capacidad_requerida: number;
  distancia: number;
  viaticos: number;
  peajes: number;
  porcentaje_cliente: number;
  fecha: string; // ISO string "YYYY-MM-DD"
}

export interface CotizacionResponse {
  vehiculo?: string;
  tipo_carga?: string;
  costo_estimado?: number;
  mensaje?: string;
}


export interface CotizacionState {
    vehiculo?: string;
    tipo_carga?: string;
    costo_estimado?: number;
    mensaje?: string;
}

export interface ContextProps {
    // ... tus otros estados
    cotizacion: CotizacionState | null;
    setCotizacion: React.Dispatch<React.SetStateAction<CotizacionState | null>>;
    clearCotizacion: () => void;
}
