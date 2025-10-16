// import "./App.css";
import MartixCalulatorApp from "./pages/MartixCalulatorApp";
import MatrixProvider from "./hooks/matrix/MatrixProvider";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <>
      <MatrixProvider>
        <Toaster position="top-right" />
        <MartixCalulatorApp />
      </MatrixProvider>
    </>
  );
}

export default App;
