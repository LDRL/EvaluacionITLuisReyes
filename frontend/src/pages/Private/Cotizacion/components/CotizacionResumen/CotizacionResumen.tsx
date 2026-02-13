import { useCotizacion } from "../../hooks/useCotizacion";


const ResumenCotizacion = () => {
    const { cotizacion } = useCotizacion();

    if (!cotizacion) return <p>No hay cotización aún.</p>;

    return (
        <div>
            {cotizacion.mensaje ? (
                <p>{cotizacion.mensaje}</p>
            ) : (
                <>
                    <p>Vehículo: {cotizacion.vehiculo}</p>
                    <p>Tipo de carga: {cotizacion.tipo_carga}</p>
                    <p>Costo estimado: {cotizacion.costo_estimado}</p>
                </>
            )}
        </div>
    );
};