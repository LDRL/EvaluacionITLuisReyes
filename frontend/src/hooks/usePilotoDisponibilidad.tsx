import { useMutation, useQueryClient } from "@tanstack/react-query";
import clientAxios from "@/config/clientAxios";
import { VerificarPiloto, ApiVerificarPiloto, VerificarPilotoAdapter, PilotoDisponible } from "./useFetchOptions";

const apiUrl = import.meta.env.VITE_API_URL;

export const useVerificarPiloto = () => {
  const queryClient = useQueryClient();

  return useMutation<PilotoDisponible, Error, VerificarPiloto>({
    mutationFn: async (data) => {
      const response = await clientAxios.post<ApiVerificarPiloto>(
        `${apiUrl}servicios/verificar-piloto-disponible`,
        data
      );

      if (response.status !== 200) {
        throw new Error("Error al verificar piloto");
      }

      // Adapter transforma a nuestro tipo local
      return VerificarPilotoAdapter(response.data);
    },

    onSuccess: (data) => {
      console.log("Piloto verificado:", data);
    },

    onError: (error) => {
      alert(`Error al verificar piloto: ${error.message}`);
      console.error(error);
    },
  });
};
