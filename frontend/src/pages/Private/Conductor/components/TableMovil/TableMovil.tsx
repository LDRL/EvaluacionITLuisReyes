import React from 'react';
import { Button, Card, CardContent, Pagination } from '@mui/material';
import { Conductor } from '../../models';

interface ConductorListProps {
    conductores: Conductor[];
    totalConductor: number;
    paginationModel: { page: number; pageSize: number };
    handleEditConductor: (category: Conductor) => void;
    handlePaginationModelChange: (newPaginationModel: { page: number; pageSize: number }) => void;
    totalPagesMobile: number;
}

const TableMovil: React.FC<ConductorListProps> = ({
    conductores,
    totalConductor,
    paginationModel,
    handleEditConductor,
    handlePaginationModelChange,
    totalPagesMobile,
}) => {
    return (
        <>
            {conductores.map((client) => (
                <Card key={client.id} style={{ marginBottom: '16px' }}>
                    <CardContent>
                        <h3>{client.name}</h3>
                        <p>Código: {client.id}</p>
                        <Button
                            variant="contained"
                            color="success"
                            onClick={() => handleEditConductor(client)}
                        >
                            Editar
                        </Button>
                    </CardContent>
                </Card>
            ))}
            <Pagination
                count={Math.ceil(totalConductor / totalPagesMobile)}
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
