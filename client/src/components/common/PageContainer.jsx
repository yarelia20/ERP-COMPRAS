import { Box } from "@mui/material";

function PageContainer({ children }) {
    return (
        <Box
            sx={{
                minHeight: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "#f5f5f5",
            }}
        >
            {children}
        </Box>
    );
}

export default PageContainer;