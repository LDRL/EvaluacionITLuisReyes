import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ApiVerificarDisponibilidad, VerificarDisponibilidad, VerificarDisponibilidadAdapter } from "./useFetchOptions";
import clientAxios from "@/config/clientAxios";

const apiUrl = import.meta.env.VITE_API_URL;

export const useVerificarDisponibilidad = () => {
  const queryClient = useQueryClient();

  return useMutation<
    ApiVerificarDisponibilidad, // response type
    Error,                      // error type
    VerificarDisponibilidad     // request type
  >({
    mutationFn: async (data) => {
      const response = await clientAxios.post<ApiVerificarDisponibilidad>(
        `${apiUrl}servicios/verificar-disponibilidad`,
        data
      );

      if (response.status !== 200) {
        throw new Error("Error al verificar disponibilidad");
      }

      return VerificarDisponibilidadAdapter(response.data);
    },

    onSuccess: (data) => {
      
      console.log("Disponibilidad verificada:", data);
    },

    onError: (error) => {
      alert(`Error al verificar disponibilidad: ${error.message}`);
      console.error(error);
    },
  });
};
