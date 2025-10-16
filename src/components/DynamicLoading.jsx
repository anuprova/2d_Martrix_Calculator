import myAnimation from "../animation/loading.json";
import Lottie from "lottie-react";
import { Box } from "@mui/material";

const DynamicLoading = () => {
  return (
    <Box
      sx={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "rgba(255, 255, 255, 0.7)",
        zIndex: 9999,
      }}
    >
      <Lottie
        animationData={myAnimation}
        loop={true}
        autoplay={true}
        style={{ width: 400, height: 400 }}
      />
    </Box>
  );
};

export default DynamicLoading;
