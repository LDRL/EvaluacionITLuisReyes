import axios from 'axios';
import { useState, useEffect } from 'react';
import { PaginationModel, pageSize } from '@/utils';
import { VehiculoAdapter, VehiculoListAdapter } from '../adapter';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { VehiculoList, ApiResponse, Vehiculo } from '../models';
import { useProductContext } from '@/context';


const apiUrl = import.meta.env.VITE_API_URL;
console.log(apiUrl);

export const useFetchVehiculos = (page: number = 1, search: string) => {
    return useQuery<ApiResponse, Error>({
        queryKey: ['vehiculos', page, search],
        queryFn: async () => {
            const response = await axios.get<ApiResponse>(`${apiUrl}vehiculos/?page=${page}&search=${search}`);
            console.log(response.data);
            return response.data;   
        }
    });
};

//Hook for list vehiculos and search for name

export const useVehiculo = (initialPage: number = 1) => {
    const {vehiculoState} = useProductContext();
    const search = vehiculoState.search;

    const [vehiculos, setVehiculos] = useState<VehiculoList>([]);
    const [totalVehiculos, setTotal] = useState<number>(0);
    const [page, setPage] = useState<number>(initialPage);


    const [paginationModel, setPaginationModel] = useState<PaginationModel>({
        page: initialPage - 1,
        pageSize: pageSize,
    });

    const { data, error, isLoading } = useFetchVehiculos(page,search);

    useEffect(() => {
        if(data){
            const adaptedProducts = data ? VehiculoListAdapter(data.data) : []; // Todo cambiar a data cuando en la api mande data en ves de marcas
            setVehiculos(adaptedProducts || []);
            setTotal(data?.total || 0);
        }
    }, [data]);

    const handlePaginationModelChange = (newPaginationModel: PaginationModel) => {
        setPaginationModel(newPaginationModel);
        const newPage = newPaginationModel.page + 1;
        setPage(newPage);
    };

    return {
        vehiculos,
        totalVehiculos,
        isLoading,
        error,
        paginationModel,
        handlePaginationModelChange,
    };
};

// Hook for get an Vehiculo for id
export const useGetVehiculo = (vehiculoId: string) => {
    return useQuery<Vehiculo, Error>({
        queryKey: ['vehiculo', vehiculoId], // Clave de consulta
        queryFn: async () => {
            const response = await axios.get<{ data: Vehiculo }>(`${apiUrl}marcas/${vehiculoId}/`);

            if (response.status !== 200) {
                throw new Error('Error al cargar la marca');
            }

            return VehiculoAdapter(response.data.data); // Adaptamos y devolvemos el producto
        },
    });
};


// Hook for create new Vehiculo
export const useCreateVehiculo = () => {
    const queryClient = useQueryClient();

    return useMutation<Vehiculo, Error, Vehiculo>({
        mutationFn: async (newVehiculo) => {
            const vehiculo = {
                placa: newVehiculo.placa,
            };

            const response = await axios.post<{ message: string, data: Vehiculo }>(`${apiUrl}marcas/`, vehiculo);

            if (response.status !== 201) {
                throw new Error('Error al crear la marca');
            }

            return VehiculoAdapter(response.data.data);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['vehiculos'] });
        },
        onError: (error) => {
            alert(`Error al crear vehiculo: ${error.message}`);
            // TODO:  Considerar usar un componente de notificación en lugar de alert
            console.error(`Error al crear vehiculo: ${error}`);
        },
    });
};

// Hook para actualizar un producto existente
export const useUpdateVehiculo = () => {
    const queryClient = useQueryClient();

    return useMutation<Vehiculo, Error, Vehiculo>({
        mutationFn: async (updatedVehiculo) => {
            const vehiculo = {
                placa: updatedVehiculo.placa,
            };

            const response = await axios.put<{ message: string, data: Vehiculo }>(`${apiUrl}marcas/${updatedVehiculo.id}/`, vehiculo);

            if (response.status !== 201) {
                throw new Error('Error al actualizar la marca');
            }

            return VehiculoAdapter(response.data.data); // Se adpata la vehiculo y se retorna actualizado
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['vehiculos'] });
        },
        onError: (error) => {
            console.error(`Error actualizar vehiculo: ${error}`);
        },
    });
};