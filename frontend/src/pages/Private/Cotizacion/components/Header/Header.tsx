import React from 'react';
import { Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

import "./Header.css"


const Header: React.FC = () => {
  const navigate = useNavigate()
 
  const handleClick = () => {
    navigate("create")
  };

  

  return (
    <div className='header'>
      <div style={{ alignItems: "right" }}>
        
      </div>

      <div>
        <Button variant="contained" color="primary" onClick={handleClick}>
          Crear Cotizacion
        </Button>
      </div>
    </div>
  );
};

export default Header;
