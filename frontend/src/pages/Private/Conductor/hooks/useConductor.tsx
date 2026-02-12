import { useState, useEffect } from 'react';
import { PaginationModel, pageSize } from '@/utils';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useProductContext } from '@/context';
import { ApiConductor, ApiResponse, Conductor, ConductorList } from '../models';
import { ConductorAdapter, ConductorListAdapter } from '../adapter';
import clientAxios from '@/config/clientAxios';

const apiUrl = import.meta.env.VITE_API_URL;

export const useFetchConductors = (page: number = 1, search: string) => {
    return useQuery<ApiResponse, Error>({
        queryKey: ['conductores', page, search],
        queryFn: async () => {
            const response = await clientAxios.get<ApiResponse>(`${apiUrl}conductores/?page=${page}&search=${search}`);
            return response.data;   
        }
    });
};

//Hook for list clients and search for name

export const useConductor = (initialPage: number = 1) => {
    const {conductorState} = useProductContext();
    const search = conductorState.search;

    const [conductors, setConductors] = useState<ConductorList>([]);
    const [totalConductor, setTotal] = useState<number>(0);
    const [page, setPage] = useState<number>(initialPage);


    const [paginationModel, setPaginationModel] = useState<PaginationModel>({
        page: initialPage - 1,
        pageSize: pageSize,
    });

    const { data, error, isLoading } = useFetchConductors(page,search);

    useEffect(() => {
        if(data){
            const adaptedProducts = data ? ConductorListAdapter(data.data) : []; // Todo cambiar a data cuando en la api mande data en ves de marcas
            setConductors(adaptedProducts || []);
            setTotal(data?.total || 0);
        }
    }, [data]);

    const handlePaginationModelChange = (newPaginationModel: PaginationModel) => {
        setPaginationModel(newPaginationModel);
        const newPage = newPaginationModel.page + 1;
        setPage(newPage);
    };

    return {
        conductors,
        totalConductor,
        isLoading,
        error,
        paginationModel,
        handlePaginationModelChange,
    };
};

// Hook for get an Client for id
export const useGetConductor = (Id: string) => {
    return useQuery<Conductor, Error>({
        queryKey: ['client', Id], // Clave de consulta
        queryFn: async () => {
            const response = await clientAxios.get<{ data: ApiConductor }>(`${apiUrl}conductores/${Id}/`);

            if (response.status !== 200) {
                throw new Error('Error al cargar la marca');
            }

            return ConductorAdapter(response.data.data); // Adaptamos y devolvemos el producto
        },
    });
};


// Hook for create new Client
export const useCreateConductor = () => {
    const queryClient = useQueryClient();

    return useMutation<Conductor, Error, Conductor>({
        mutationFn: async (newClient) => {
            const client = {
                nombre: newClient.name,
                apellido: newClient.lastName,
                telefono: newClient.phone,
                estado: newClient.state,
                tipo: newClient.type
            };

            const response = await clientAxios.post<{ message: string, data: ApiConductor }>(`${apiUrl}conductores/`, client);

            if (response.status !== 201) {
                throw new Error('Error al crear la marca');
            }

            return ConductorAdapter(response.data.data);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['conductores'] });
        },
        onError: (error) => {
            alert(`Error al crear el cliente: ${error.message}`);
            // TODO:  Considerar usar un componente de notificación en lugar de alert
            console.error(`Error al crear cliente: ${error}`);
        },
    });
};

// Hook para actualizar un conductor existente
export const useUpdateConductor = () => {
    const queryClient = useQueryClient();

    return useMutation<Conductor, Error, Conductor>({
        mutationFn: async (updatedConductor) => {
            const client = {
                nombre: updatedConductor.name,
                apellido: updatedConductor.lastName,
                telefono: updatedConductor.phone,
                estado: updatedConductor.state,
                tipo: updatedConductor.type

            };

            const response = await clientAxios.put<{ message: string, data: ApiConductor }>(`${apiUrl}clientes/${updatedConductor.id}/`, client);

            if (response.status !== 201) {
                throw new Error('Error al actualizar la marca');
            }

            return ConductorAdapter(response.data.data); 
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['conductores'] });
        },
        onError: (error) => {
            console.error(`Error updating Client: ${error}`);
        },
    });
};

export const useDeleteClient = () => {
    const queryClient = useQueryClient();

    return useMutation<string, Error, number>({
        mutationFn: async (clientId) => {
            
            const response = await clientAxios.put<{ message: string }>(`${apiUrl}conductores/${clientId}/`);

            if (response.status !== 201) {
                throw new Error('Error al actualizar la marca');
            }

            return response.data.message; 
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['conductores'] });
        },
        onError: (error) => {
            console.error(`Error updating Client: ${error}`);
        },
    });
};