import { useReducer } from "react";
import MatrixContext from "./matrixContext";

const generateMatrix = (rows, cols, fn) =>
  Array.from({ length: rows }, (_, i) =>
    Array.from({ length: cols }, (_, j) => fn(i, j))
  );

const addMatrices = (a, b) =>
  a.map((row, i) => row.map((cell, j) => cell + b[i][j]));

const initialState = {
  rows: "",
  cols: "",
  matrixA: null,
  matrixB: null,
  matrixSum: null,
  matrixMul: null,
};

const matrixReducer = (state, action) => {
  switch (action.type) {
    case "SET_ROWS":
      return { ...state, rows: action.payload };
    case "SET_COLS":
      return { ...state, cols: action.payload };
    case "GENERATE": {
      const r = parseInt(state.rows, 10);
      const c = parseInt(state.cols, 10);
      if (!r || !c || r < 1 || c < 1) {
        return state;
      }
      const newMatrixA = generateMatrix(r, c, (i, j) => i + j);
      const newMatrixB = generateMatrix(r, c, (i, j) => i * j);
      return {
        ...state,
        matrixA: newMatrixA,
        matrixB: newMatrixB,
        matrixSum: null,
        matrixMul: null,
      };
    }
    case "ADD": {
      if (!state.matrixA || !state.matrixB) {
        return state;
      }
      const sum = addMatrices(state.matrixA, state.matrixB);
      return { ...state, matrixSum: sum };
    }

    case "RESET":
      return initialState;

    default:
      return state;
  }
};

const MatrixProvider = ({ children }) => {
  const [state, dispatch] = useReducer(matrixReducer, initialState);

  return (
    <MatrixContext.Provider
      value={{
        state,
        dispatch,
      }}
    >
      {children}
    </MatrixContext.Provider>
  );
};

export default MatrixProvider;
