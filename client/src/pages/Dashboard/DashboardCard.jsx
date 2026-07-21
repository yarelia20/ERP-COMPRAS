import { Box, Card, CardContent, CardHeader, Divider, Stack, Typography, Grid } from "@mui/material";
import AssignmentIcon from '@mui/icons-material/Assignment';

const datosDefault = [
  { etiqueta: "Indicador A", valor: 0 },
  { etiqueta: "Indicador B", valor: 0 },
  { etiqueta: "Indicador C", valor: 0 }
];
function DashboardCard({ titulo, icono, datos = [] }) {
  const cardStyle = {
    borderRadius: "8px",
    boxShadow: "0px 2px 4px rgba(0,0,0,0.05)",
    height: "100%"
  };

  return (
    <Card variant="outlined" sx={cardStyle}>
      {/* El título y el icono cambian dinámicamente según lo que le mandes */}
      <CardHeader
        avatar={icono}
        title={titulo}
        titleTypographyProps={{ variant: "subtitle1", fontWeight: "bold" }}
        sx={{ py: 1.5, px: 2, backgroundColor: "#fafafa" }}
      />
      <Divider />
      <CardContent sx={{ p: 2, "&:last-child": { pb: 2 } }}>
        <Stack spacing={1.5}>
          {/* Recorremos el arreglo de datos para pintar las filas de manera automática */}
          {datos.map((item, index) => (
            <Box key={index} sx={{ display: "flex", justifyContent: "space-between" }}>
              <Typography variant="body2" color="text.secondary">
                {item.etiqueta}
              </Typography>
              <Typography 
                variant="body2" 
                fontWeight="600" 
                color={item.color || "text.primary"} // Si tiene un color especial (como verde), lo usa
              >
                {item.valor}
              </Typography>
            </Box>
          ))}
        </Stack>
      </CardContent>
    </Card>
  );
}

export default DashboardCard;