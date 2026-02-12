import React from 'react';
import { Button, Card, CardContent, Pagination } from '@mui/material';
import { Vehiculo } from '../../models';

interface VehiculoListProps {
    vehiculos: Vehiculo[];
    totalVehiculo: number;
    paginationModel: { page: number; pageSize: number };
    handleEditVehiculo: (category: Vehiculo) => void;
    handlePaginationModelChange: (newPaginationModel: { page: number; pageSize: number }) => void;
    totalPagesMobile: number;
}

const TableMovil: React.FC<VehiculoListProps> = ({
    vehiculos,
    totalVehiculo,
    paginationModel,
    handleEditVehiculo,
    handlePaginationModelChange,
    totalPagesMobile,
}) => {
    return (
        <>
            {vehiculos.map((vehiculo) => (
                <Card key={vehiculo.id} style={{ marginBottom: '16px' }}>
                    <CardContent>
                        <h3>{vehiculo.placa}</h3>
                        <p>Código: {vehiculo.id}</p>
                        <Button
                            variant="contained"
                            color="success"
                            onClick={() => handleEditVehiculo(vehiculo)}
                        >
                            Editar
                        </Button>
                    </CardContent>
                </Card>
            ))}
            <Pagination
                count={Math.ceil(totalVehiculo / totalPagesMobile)}
                page={paginationModel.page + 1}
                onChange={(event, value) =>
                    handlePaginationModelChange({ page: value - 1, pageSize: paginationModel.pageSize })
                }
                color="primary"
                style={{ marginTop: '16px', display: 'flex', justifyContent: 'center' }}
                siblingCount={0}
                variant="outlined"
            />
        </>
    );
};

export default TableMovil;
