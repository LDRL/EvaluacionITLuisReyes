import { useProductContext } from "@/context";

export const useCotizacion = () => {
    const { cotizacion, setCotizacion, clearCotizacion } = useProductContext();
    return { cotizacion, setCotizacion, clearCotizacion };
};