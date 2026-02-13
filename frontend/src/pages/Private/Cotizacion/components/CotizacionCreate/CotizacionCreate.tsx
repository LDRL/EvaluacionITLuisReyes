import "./CotizacionCreate.css"
import CardForm from "@/components/Cards/CardForm";
import { Box, Button } from "@mui/material";
import { FormDate, FormDropdown, FormInputNumber, FormInputText } from "@/components";
import { useForm } from "react-hook-form";
import { useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';
import { useFetchRegionesOptions, useFetchTipoCargaOptions, VerificarDisponibilidad, VerificarPiloto  } from "@/hooks/useFetchOptions";
import { useVerificarDisponibilidad } from "@/hooks/useVerificarDisponibilidad";

import { toast } from 'react-toastify';
import { useVerificarPiloto } from "@/hooks/usePilotoDisponibilidad";
import { useState } from "react";

interface CotizacionFormData {
    id: number,
    id_tipo_carga: number;
    capacidad_requerida: number;
    distancia: number;
    fecha: string;
    id_vehiculo:number;
    placa:string;
    fecha_solicitada: string;
    id_region_origen: number;
    id_region_destino: number;
    codigo_empleado: string;
}

const CotizacionCreate = () => {
    const navigate = useNavigate();

    const {data: regionOptions} = useFetchRegionesOptions();
    const {data: options, } = useFetchTipoCargaOptions();
    //Buscar vehiculo por placa
    const searchDisponibilidad = useVerificarDisponibilidad();

    const { control, handleSubmit,  watch, trigger} = useForm<CotizacionFormData>({
        defaultValues: { 
            id: 0,
            id_tipo_carga: 0,
            capacidad_requerida: 0,
            distancia: 0,
            fecha: "",
            id_vehiculo:0 ,
            placa: "",
            id_region_origen:0,
            id_region_destino: 0,
            codigo_empleado: ''
        },
    });
    
    //Validar piloto
    const searchPiloto = useVerificarPiloto();

    const [pilotoEncontrado, setPilotoEncontrado] = useState<any | null>(null);
    
    //OnClick
    const handleClick = async () => {
        const formData = watch();

        // Validar campos obligatorios
        const camposValidos = await trigger([
            "placa",
            "id_tipo_carga",
            "id_region_origen",
            "id_region_destino",
            "fecha_solicitada",
            "distancia"
        ]);

        if (!camposValidos) {
            toast.error("Por favor, completa todos los campos requeridos antes de continuar.");
            return;
        }

        const dataToSend: VerificarDisponibilidad = {
            placa: formData.placa,
            id_tipo_carga: formData.id_tipo_carga,
            id_region_origen: formData.id_region_origen,
            id_region_destino: formData.id_region_destino,
            fecha_solicitada: dayjs(formData.fecha_solicitada).format("YYYY-MM-DD"),
            distancia: formData.distancia,
        };

        try {
            const result = await searchDisponibilidad.mutateAsync(dataToSend);

            if(result.disponible) {
                toast.success(`Disponible!\n${result.mensaje}\nRegion actual: ${result.region_actual?.nombre}`, {
                    style: { whiteSpace: 'pre-line' } 
                });
            } else {
                toast.error(result.mensaje);
            }
        } catch (error) {
            console.error("Error al verificar disponibilidad:", error);
            toast.error("Error al consultar disponibilidad");
        }
    };


    const handleVerPiloto = async () => {
        const formData = watch(); // usando react-hook-form

        // Validar campos obligatorios
        const camposValidos = await trigger([
            "codigo_empleado",            
            "fecha_solicitada",
        ]);

        if (!camposValidos) {
            toast.error("Por favor, completa todos los campos requeridos antes de continuar.");
            return;
        }

        const dataToSend: VerificarPiloto = {
            codigo_empleado: formData.codigo_empleado,
            fecha_solicitada: dayjs(formData.fecha_solicitada).format("YYYY-MM-DD")
        };

        try {
            const result = await searchPiloto.mutateAsync(dataToSend);

            if(result.disponible) {
                setPilotoEncontrado(result.piloto);
                toast.success(`Piloto disponible: ${result.piloto?.nombre} ${result.piloto?.apellido}`);
            } else {
                toast.error(result.mensaje);
                setPilotoEncontrado(null);
            }
        } catch (error) {
            console.error("Error al verificar piloto:", error);
        }
    };

    const onSubmit = async (data: CotizacionFormData) => {
        console.log(data);
    };

    return (
        <div className="container">
            <CardForm
            titulo="Cotizacion"
            subtitulo="Crear"
            >
                <Box
                component="form"
                onSubmit={handleSubmit(onSubmit)}
                autoComplete="off"
                >
                    <div className='container_selector'>
                        <h3>Elegir Vehiculo</h3>
                    </div>

                    <div className='header'>
                        <div style={{ alignItems: "right" }}>
                            <FormInputText
                                name="placa"
                                label="No. placa"
                                control={control}
                            />
                        </div>

                        <div>
                            <Button variant="contained" color="primary" onClick={handleClick}>
                                ver disponibilidad
                            </Button>
                        </div>
                    </div>
                    <br />
                    <div className="section">
                        
                    </div>
                    <div className='section'>
                        <FormInputNumber
                        name="distancia"
                        control={control}
                        label="distancia"
                        rules={{ required: 'Distancia es requerida' }}
                        />
                    </div>

                    <div className='container_selector'>
                        <FormDropdown
                            name="id_tipo_carga"
                            control={control}
                            label="Tipo carga......"
                            rules={{ required: 'tipo carga es requerido' }}
                            options={options || []}
                        />
                        <FormDropdown
                            name="id_region_origen"
                            control={control}
                            label="Region Origen"
                            rules={{ required: 'region origen es requerido' }}
                            options={regionOptions || []}
                        />

                        <FormDropdown
                            name="id_region_destino"
                            control={control}
                            label="Region Destino"
                            rules={{ required: 'region destino es requerido' }}
                            options={regionOptions || []}
                        />
                    </div>

                    <FormDate
                        name="fecha_solicitada"
                        control={control}
                        label='Fecha'
                        rules={{required: 'Fecha es un campo requerido'}}
                    />

                    <hr />
                    <div className='container_selector'>
                        <h3>Conductor y ayudante</h3>
                    </div>
                    

                    <div className='header'>
                        <div style={{ alignItems: "right" }}>
                            <FormInputText
                                name="codigo_empleado"
                                label="Codigo empleado"
                                control={control}
                                rules={{required: 'Campo requerido'}}
                            />
                        </div>

                        <div>
                            <Button variant="contained" color="primary" onClick={handleVerPiloto}>
                                ver piloto disponible
                            </Button>
                        </div>
                    </div>
                    <div className='container_selector'>
                        {pilotoEncontrado && (
                            <div>
                                <p><strong>Nombre:</strong> {pilotoEncontrado.nombre} {pilotoEncontrado.apellido}</p>
                            </div>
                        )}
                    </div>

                    <div className='container_button'>
                        <Button
                            variant="contained"
                            type="submit"
                            sx={{ mt: 2 }}
                        >
                            Cotizar
                        </Button>
                        <Button
                            variant="contained"
                            type="button"
                            sx={{ mt: 2 }}
                            color='error'
                            onClick={() => navigate('/private/cotizacion')}
                        >
                            Cancelar
                        </Button>
                    </div>
                </Box>
            </CardForm>
        </div>
    );
};


export default CotizacionCreate;