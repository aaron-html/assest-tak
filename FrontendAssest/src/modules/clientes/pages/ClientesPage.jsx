import { Grid2 } from '@mui/material';
import { TableClientes } from '../components/TableClientes';

export const ClientesPage = () => {
  return (
    <Grid2 container spacing={2}>
      <TableClientes />
    </Grid2>
  );
};
