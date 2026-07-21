import { Typography } from "@mui/material";

function LoginHeader() {
    return (
        <>
            <Typography
                variant="h3"
                align="center"
                gutterBottom
            >
                ERP
            </Typography>

            <Typography
                align="center"
                color="text.secondary"
            >
                Iniciar Sesión
            </Typography>
        </>
    );
}

export default LoginHeader;