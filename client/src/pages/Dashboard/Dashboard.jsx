import { Box, Typography, Grid} from "@mui/material";
import AssignmentIcon from '@mui/icons-material/Assignment';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import DashboardCard from "./DashboardCard";

function Dashboard() {
    const datosRequisiciones = [
        { etiqueta: "Nuevas", valor: 18 },
        { etiqueta: "Autorizadas", valor: 42, color: "success.main" },
        { etiqueta: "Con OC", valor: 27 },
        { etiqueta: "Surtidas", valor: 15 }
    ];

    // 2. Definimos la lista de datos para Órdenes de Compra
    const datosOC = [
        { etiqueta: "Nuevas", valor: 12 },
        { etiqueta: "Autorizadas", valor: 8, color: "success.main" },
        { etiqueta: "Sin surtir", valor: 5, color: "error.main" },
        { etiqueta: "Surtidas", valor: 31 }
    ];
    return (

        <Box sx={{ flexGrow: 1, p: 3, backgroundColor: "#fbfbfd", minHeight: "100vh" }}>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 4, color: "#1e293b" }}>
                Dashboard
            </Typography>

            {/* El Grid contenedor se encarga de agruparlas y darles espacio */}
            <Grid container spacing={3}>

                {/* Tarjeta de Requisiciones (Toma la mitad de la pantalla en sm={6}) */}
                <Grid item xs={12} sm={6}>
                    <DashboardCard
                        titulo="Requisiciones"
                        icono={<AssignmentIcon sx={{ color: "#0284c7" }} />}
                        datos={datosRequisiciones} // 👈 Aquí le mandamos tus datos reales
                    />
                </Grid>

                {/* Tarjeta de Órdenes de Compra (Toma la otra mitad) */}
                <Grid item xs={12} sm={6}>
                    <DashboardCard
                        titulo="Órdenes de Compra"
                        icono={<ShoppingCartIcon sx={{ color: "#ea580c" }} />}
                        datos={datosOC} // 👈 Aquí le mandamos tus datos reales
                    />
                </Grid>

            </Grid>
        </Box>
    );
}


export default Dashboard;