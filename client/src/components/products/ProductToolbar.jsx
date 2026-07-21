import {
    Box,
    Button,
    TextField,
    Typography
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";

function ProductToolbar({onNew}) {

    return (
        <Box>

            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 3
                }}
            >

                <Typography
                    variant="h5"
                    fontWeight="bold"
                >
                    Productos
                </Typography>

                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={onNew}
                >
                    Nuevo
                </Button>


            </Box>
            <Box
                sx={{
                    mt: 2,
                }}
            >

                <TextField
                    label="Buscar producto"
                    placeholder="Código o descripción"
                    size="small"
                    fullWidth
                />

            </Box>

        </Box>

    );

}

export default ProductToolbar;