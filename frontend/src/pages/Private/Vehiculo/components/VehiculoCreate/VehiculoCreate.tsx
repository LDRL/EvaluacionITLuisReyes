import React, { CSSProperties, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Box, Button} from '@mui/material';
import { useForm } from 'react-hook-form';
import { Vehiculo } from '../../models';
import { ClipLoader } from 'react-spinners';
import "./VehiculoCreate.css"
import { useCreateVehiculo, useGetVehiculo, useUpdateVehiculo } from '../../hooks/useVehiculo';
import CardForm from '@/components/Cards/CardForm';
import { useProductContext } from '@/context';
import { PrivateRoutes } from '@/utils/routes';
import LoadMask from '@/components/LoadMask/LoadMask';
import { FormInputText } from '@/components';


const override: CSSProperties = {
  display: "block",
  margin: "0 auto",
  borderColor: "red",
};

const VehiculoCreate: React.FC = () => {
  const [loading , setLoading] = useState<boolean>(false);
  const [subtitulo, setSubtitulo] = useState<string>("");
  const [color] = useState("#ffffff")
  const navigate = useNavigate();

  const {id} = useParams<{id: string}>(); //Se captura el id de un producto
  const {vehiculoState, editVehiculo, clearVehiculo} = useProductContext();
  
  const { control, handleSubmit, reset} = useForm<Vehiculo>({
    defaultValues: { id: 0, placa: ''},
  });


 // Llamar al hook aquí
 const { data, isLoading, isError } = id ? useGetVehiculo(id) : { data: null, isLoading: false, isError: false };

 const createVehiculoMutation = useCreateVehiculo();
 const updateVehiculoMutation = useUpdateVehiculo();

 useEffect(() => {
  if (id && data) {
    editVehiculo(data);
    return
  }

  clearVehiculo()
 }, [data]);


  useEffect(() => {
    if (vehiculoState.currentVehiculo) {
      reset(vehiculoState.currentVehiculo);
      setSubtitulo("Editar")
    } else {
      reset({ id: 0, placa: ''});
      setSubtitulo("Nuevo")
    }
  }, [vehiculoState.currentVehiculo, reset]);


  const onSubmit = async (data: Vehiculo) => {
    setLoading(true);
    try {
      if (vehiculoState.currentVehiculo) {
        await updateVehiculoMutation.mutateAsync(data);
      } else { // Create a new Vehiculo
        await createVehiculoMutation.mutateAsync(data);
      }
      navigate(`/private/${PrivateRoutes.VEHICULO}`, {replace:true})
    } catch (error) {
      console.log(error)
    }
    finally {
      setLoading(false); // Desactiva el loader
    }
  };

  return (    
    <div className='container'>
      {loading && (
        <div className="sweet-loading">
          <ClipLoader
            color={color}
            loading={loading}
            cssOverride={override}
            size={150}
            aria-label="Loading Spinner"
            data-testid="loader"
          />
        </div>
      )}

      <CardForm
        titulo='Vehiculo'
        subtitulo={subtitulo}
      >
        <LoadMask/>
        <Box
          component="form"
          onSubmit={handleSubmit(onSubmit)}
          autoComplete="off"
        >
          <div className='section'>
            <FormInputText
              name="name"
              control={control}
              label="Nombre categoría"
              rules={{ required: 'Product name is required' }}
            />
          </div>

          <div className='container_button'>
            <Button
              variant="contained"
              type="submit"
              sx={{ mt: 2 }}
            >
              Guardar
            </Button>
            <Button
              variant="contained"
              type="button"
              sx={{ mt: 2 }}
              color='error'
              onClick={() => navigate('/private/vehiculo')}
            >
              Cancelar
            </Button>
          </div>
        </Box>
      </CardForm>
    </div>
  );
};

export default VehiculoCreate;