import clientAxios from '@/config/clientAxios';
import {useQuery, useMutation} from '@tanstack/react-query'


interface Option{
    value: number;
    label: string;
}

export interface Catalogo {
  id: number;
  nombre: string;
}

interface Role {
    id_rol: number;
    nombre: string;
}

interface ApiRoleResponse{
    msg: string;
    data: Role[];
}


export interface VehiculoResponse {
  id: number;
  placa: string;
  capacidad_m3: number;
  consumo_combustible_km: number;
  costo_depreciacion_km: number;
  disponible: boolean;
  tipo_carga: string;
  region_actual: string;
}


const apiUrl = import.meta.env.VITE_API_URL;


export const useFetchRolOptions = () => {
    return useQuery<Option[], Error>({
        queryKey: ['dropdownRole'], // Se maneja como un objeto dentro de useQueryOptions para el uso de TypeScript 
        queryFn: async() => { // queryFn especifica la funcion para el consumo de la api
            const response = await clientAxios.get(`${apiUrl}roles`);
            if(response.status !== 200){
                throw new Error('Error al cargar las opciones')
            }

            const data: ApiRoleResponse = await response.data;
            return RolesAdapter(data.data);
        }
    });
};


const RolesAdapter = (roles: Role[]): Option[] => {
    return roles.map(role => ({
        value: role.id_rol,
        label: role.nombre,
    }));
};


const CatalogoAdapter = (items: Catalogo[]): Option[] => {
  return items.map(item => ({
    value: item.id,
    label: item.nombre
  }));
};

export const useFetchRegionesOptions = () => {
  return useQuery<Option[], Error>({
    queryKey: ['dropdownRegiones'],
    queryFn: async () => {
      const response = await clientAxios.get('catalogos/regiones');

      if (response.status !== 200) {
        throw new Error('Error al cargar regiones');
      }

      const data: Catalogo[] = response.data;
      return CatalogoAdapter(data);
    }
  });
};

export const useFetchTipoCargaOptions = () => {
  return useQuery<Option[], Error>({
    queryKey: ['dropdownTipoCarga'],
    queryFn: async () => {
      const response = await clientAxios.get('catalogos/tipos_carga');

      if (response.status !== 200) {
        throw new Error('Error al cargar tipos de carga');
      }

      const data: Catalogo[] = response.data;
      return CatalogoAdapter(data);
    }
  });
};


export const useFetchVehiculoByPlaca = () => {
  return useMutation<VehiculoResponse, Error, string>({
    mutationFn: async (placa: string) => {
      const response = await clientAxios.get(
        `vehiculos/placa/${placa}`
      );

      if (response.status !== 200) {
        throw new Error("Vehículo no encontrado");
      }

      return response.data;
    },
  });
};

//// Buscar vehiculo disponible por placa, fecha,
//// Retorna si esta disponible y si debe hacerse calculos de costo

// Request
export interface VerificarDisponibilidad {
  distancia: number;
  fecha_solicitada: string;
  id_region_destino: number;
  id_region_origen: number;
  id_tipo_carga: number;
  placa: string;
}

// Response del backend
export interface ApiVerificarDisponibilidad {
  disponible: boolean;
  mensaje: string;
  region_actual: {
    id: number | null;
    nombre: string | null;
  } | null;
}

export const VerificarDisponibilidadAdapter = (
  data: ApiVerificarDisponibilidad
) => ({
  disponible: data.disponible,
  mensaje: data.mensaje,
  region_actual: data.region_actual,
});


////
// Request para verificar piloto
export interface VerificarPiloto {
  codigo_empleado: string;
  fecha_solicitada: string; // formato "YYYY-MM-DD"
}


export interface PilotoDisponible {
  disponible: boolean;
  mensaje: string;
  piloto: {
    nombre: string;
    apellido: string;
    codigo_empleado: string;
  } | null;
}

// Response del backend
export interface ApiVerificarPiloto {
  disponible: boolean;
  mensaje: string;
  piloto_info: {
    nombre: string;
    apellido: string;
    codigo_empleado: string;
  } | null;
}

// Adapter opcional si quieres normalizar los nombres
export const VerificarPilotoAdapter = (data: ApiVerificarPiloto) => ({
  disponible: data.disponible,
  mensaje: data.mensaje,
  piloto: data.piloto_info,
});