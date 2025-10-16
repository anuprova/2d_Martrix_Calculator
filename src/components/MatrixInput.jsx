import { Box, TextField, Button } from '@mui/material';

const MatrixInput = ({ rows, cols, onRowsChange, onColsChange, onGenerate }) => {
  return (
    <Box
      sx={{
        display: 'flex',
        gap: 2,
        alignItems: 'center',
        mb: 3,
        flexDirection: { xs: 'column', sm: 'row' },
      }}
    >
      <TextField
        label="Rows"
        type="number"
        value={rows}
        onChange={onRowsChange} 
        size="small"
        sx={{ width: { xs: '100%', sm: 'auto' } }}
        InputProps={{ inputProps: { min: 1 } }} 
      />
      <TextField
        label="Columns"
        type="number"
        value={cols}
        onChange={onColsChange} 
        size="small"
        sx={{ width: { xs: '100%', sm: 'auto' } }}
        InputProps={{ inputProps: { min: 1 } }}
      />
      <Button
        variant="contained"
        onClick={onGenerate} 
        sx={{ width: { xs: '100%', sm: 'auto' } }}
      >
        Generate
      </Button>
    </Box>
  );
};

export default MatrixInput;