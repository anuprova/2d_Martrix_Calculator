import { useContext, useState } from "react";
import { Box, Button, Typography, CircularProgress } from "@mui/material";
import toast from "react-hot-toast";
import MatrixContext from "../hooks/matrix/matrixContext";
import MatrixTable from "../components/MatrixTable";
import MatrixInput from "../components/MatrixInput";

const MartixCalulatorApp = () => {
  const { state, dispatch } = useContext(MatrixContext);
  const { rows, cols, matrixA, matrixB, matrixSum } = state;
  const [loading, setLoading] = useState(false);

  const handleGenerate = () => {
    const r = parseInt(rows, 10);
    const c = parseInt(cols, 10);

    if (!r || !c) {
      toast.error("Please enter both rows and columns.");
      return;
    }

    if (r < 1 || c < 1) {
      toast.error("Rows and columns must be positive numbers.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      dispatch({ type: "GENERATE" });
      setLoading(false);
      toast.success("Matrices generated successfully!");
    }, 500);
  };

  const handleAdd = () => {
    setLoading(true);
    setTimeout(() => {
      dispatch({ type: "ADD" });
      setLoading(false);
    }, 500);
  };

  return (
    <Box sx={{ maxWidth: 600, mx: "auto", mt: 4 }}>
      <Typography variant="h5" gutterBottom>
        Matrix Calculator
      </Typography>

      <MatrixInput
        rows={rows}
        cols={cols}
        onRowsChange={(e) =>
          dispatch({ type: "SET_ROWS", payload: e.target.value })
        }
        onColsChange={(e) =>
          dispatch({ type: "SET_COLS", payload: e.target.value })
        }
        onGenerate={handleGenerate}
      />

      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", my: 4 }}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          <MatrixTable matrix={matrixA} title="Table A (Sum of I+J)" />
          <MatrixTable
            matrix={matrixB}
            title="Table B (Multiplication of I*J)"
          />

          {matrixA && matrixB && (
            <Box
              sx={{ display: "flex", flexDirection: "column", gap: 1, mb: 2 }}
            >
              <Button
                variant="outlined"
                onClick={handleAdd}
                sx={{ width: "100%" }}
              >
                A + B
              </Button>
            </Box>
          )}

          <MatrixTable matrix={matrixSum} title="Result Table (A + B)" />
        </>
      )}
    </Box>
  );
};

export default MartixCalulatorApp;
