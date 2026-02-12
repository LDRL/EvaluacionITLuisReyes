import React, { CSSProperties, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Box, Button} from '@mui/material';
import { useForm } from 'react-hook-form';
import { Conductor } from '../../models';
import { ClipLoader } from 'react-spinners';
import "./ConductorCreate.css"
import { useCreateConductor, useGetConductor, useUpdateConductor } from '../../hooks/useConductor';
import CardForm from '@/components/Cards/CardForm';
import { useProductContext } from '@/context';
import { PrivateRoutes } from '@/utils/routes';
import LoadMask from '@/components/LoadMask/LoadMask';
import { FormInputText } from '@/components';
import { toast } from 'react-toastify';


const override: CSSProperties = {
  display: "block",
  margin: "0 auto",
  borderColor: "red",
};

const ConductorCreate: React.FC = () => {
  const [loading , setLoading] = useState<boolean>(false);
  const [subtitulo, setSubtitulo] = useState<string>("");
  const [color] = useState("#ffffff")
  const navigate = useNavigate();

  const {id} = useParams<{id: string}>(); //Se captura el id de un producto
   const {conductorState, editConductor, clearConductor} = useProductContext();
  

  const { control, handleSubmit, reset} = useForm<Conductor>({
    defaultValues: { id: 0, name: '', lastName:'',  type:'', phone:'', state:''},
  });


 // Llamar al hook aquí
 const { data, isLoading, isError } = id ? useGetConductor(id) : { data: null, isLoading: false, isError: false };

 const createConductorMutation = useCreateConductor();
 const updateConductorMutation = useUpdateConductor();

 useEffect(() => {
  if (id && data) {
    editConductor(data);
    return
  }

  clearConductor()
 }, [data]);


  useEffect(() => {
    if (conductorState.currentConductor) {
      reset(conductorState.currentConductor);
      setSubtitulo("Editar")
    } else {
      reset({ id: 0, name: ''});
      setSubtitulo("Nuevo")
    }
  }, [conductorState.currentConductor, reset]);


  const onSubmit = async (data: Conductor) => {
    setLoading(true);
    try {
      if (conductorState.currentConductor) {
        await updateConductorMutation.mutateAsync(data);
        toast.success("Conductor actualizado exitosamente");
      } else { 
        await createConductorMutation.mutateAsync(data);
        toast.success("Conductor creado exitosamente");
      }
      navigate(`/private/${PrivateRoutes.CONDUCTOR}`, {replace:true})
    } catch (error:any) {
      if (error && error.response && error.response.data) {
        toast.error(error.response.data.error);
      } else {
        toast.error("Ocurrió un error desconocido.");
      }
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
        titulo='Conductor'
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
              name="razon"
              control={control}
              label="razon social"
              rules={{ required: 'Campo requerido' }}
            />
          </div>

          <div className='section'>
            <FormInputText
              name="name"
              control={control}
              label="Nombre"
              rules={{ required: 'Campo requerido' }}
            />
          </div>


          <div className='section'>
            <FormInputText
              name="lastName"
              control={control}
              label="Apellido"
              rules={{ required: 'Campo requerido' }}
            />
          </div>

          <div className='section'>
            <FormInputText
              name="phone"
              control={control}
              label="Telefono"
              rules={{ required: 'Campo requerido' }}
            />
          </div>

          


          <div className='section'>
            <FormInputText
              name="email"
              control={control}
              label="Correo electronico"
              rules={{ required: 'Campo requerido' }}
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
              onClick={() => navigate('/private/conductor')}
            >
              Cancelar
            </Button>
          </div>
        </Box>
      </CardForm>
    </div>
  );
};

export default ConductorCreate;