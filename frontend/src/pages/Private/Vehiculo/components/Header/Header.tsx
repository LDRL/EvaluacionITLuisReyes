import React, { useCallback } from 'react';
import { Button } from '@mui/material';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { Vehiculo } from '../../models';

import { useProductContext } from '@/context';
import { FormInputText } from '@/components';
import debounce from 'just-debounce-it';

import "./Header.css"


const Header: React.FC = () => {
  const navigate = useNavigate()
  const {setSearchVehiculo} = useProductContext();
  const debouncedGetVehiculos = useCallback(debounce((search: string) =>{
    setSearchVehiculo(search);
  },300 ),[])

  const handleClick = () => {
    navigate("create")
  };

  const { control } = useForm<Vehiculo>({
    defaultValues: { id: 0, placa: ''},
  });

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    debouncedGetVehiculos(event.target.value)
  };

  return (
    <div className='header'>
      <div style={{ alignItems: "right" }}>
        <FormInputText
          name="search"
          control={control}
          label="Buscar"
          externalOnChange={handleSearchChange}
        />
      </div>

      <div>
        <Button variant="contained" color="primary" onClick={handleClick}>
          Crear Vehiculo
        </Button>
      </div>
    </div>
  );
};

export default Header;
