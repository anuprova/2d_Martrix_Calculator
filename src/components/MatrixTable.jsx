import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableRow,
  Paper,
} from "@mui/material";
import { memo } from "react";

const MatrixTable = ({ matrix, title }) => {
  if (!matrix) {
    return null;
  }

  return (
    <Paper
      elevation={3}
      sx={{
        mb: 3,
        borderRadius: 2,
        overflow: "hidden",
        boxShadow: "rgba(0, 0, 0, 0.1) 0px 4px 12px;",
      }}
    >
      <Box
        sx={{
          px: 2.5,
          py: 1.5,
          backgroundColor: "primary.main",
          color: "primary.contrastText",
        }}
      >
        <Typography variant="h6" component="div">
          {title}
        </Typography>
      </Box>

      <Box sx={{ overflowX: "auto" }}>
        <Table size="small">
          <TableBody
            sx={{
              "& .MuiTableRow-root:nth-of-type(odd)": {
                backgroundColor: (theme) => theme.palette.action.hover,
              },
              "& .MuiTableRow-root:hover": {
                backgroundColor: (theme) => theme.palette.action.selected,
                cursor: "pointer",
              },
              "& td, & th": { border: 0 },
            }}
          >
            {matrix.map((row, i) => (
              <TableRow key={i}>
                {row.map((cell, j) => (
                  <TableCell
                    key={j}
                    align="center"
                    sx={{ fontWeight: "600", py: 1.5 }}
                  >
                    {cell}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Box>
    </Paper>
  );
};

export default memo(MatrixTable);
