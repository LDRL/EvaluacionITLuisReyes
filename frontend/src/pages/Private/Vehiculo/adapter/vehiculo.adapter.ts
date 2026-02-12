import { Vehiculo } from "../models";

// Adapter para convertir datos de la API a Vehiculo del frontend
export const VehiculoAdapter = (vehiculo: Vehiculo): Vehiculo => {
    return {
        id: vehiculo.id,
        placa: vehiculo.placa,
        capacidad_m3: Number(vehiculo.capacidad_m3),
        consumo_combustible_km: Number(vehiculo.consumo_combustible_km),
        costo_depreciacion_km: Number(vehiculo.costo_depreciacion_km),
        tipo_carga: vehiculo.tipo_carga,
        region_actual: vehiculo.region_actual,
        disponible: Boolean(vehiculo.disponible),
    };
};

export function VehiculoListAdapter(apiVehiculoList: Vehiculo[]): Vehiculo[] {
    return apiVehiculoList.map(VehiculoAdapter);
}