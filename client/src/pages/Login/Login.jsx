import {
    Paper,
    Typography,
    TextField,
    Button,
    Stack,
} from "@mui/material";

import { useState } from "react";
import PageContainer from "../../components/common/PageContainer";
import LoginHeader from "../../components/login/LoginHeader";
function Login() {
    const [user, setUser] = useState("");
    const [password, setPassword] = useState("");
    return (

        <PageContainer>
            
            <Stack spacing={3} sx={{ mt: 4 }}>
                <LoginHeader />
                <TextField
                    label="Usuario"
                    value={user}
                    onChange={(e) => setUser(e.target.value)}
                    fullWidth
                />

                <TextField
                    label="Contraseña"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    fullWidth
                />

                <Button
                    variant="contained"
                    size="large"
                >
                    Iniciar sesión
                </Button>
                <Typography align="center">
                    Usuario: {user}
                </Typography>
            </Stack>

        </PageContainer>

    );

}

export default Login;