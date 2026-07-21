import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    TextField,
    Grid,
    FormControlLabel,
    Checkbox,
} from "@mui/material";
import { useState, useEffect } from "react";


function ProductDialog({ open, onClose, onSave, productoEditar }) {
    const productoInicial = {
        codigo: "",
        descripcion: "",
        unidad: "",
        ultimoPrecio: "",
        activo: true
    };
    const [producto, setProducto] = useState( productoInicial );
    useEffect(() => {
        console.log(productoEditar);
        if (productoEditar) {

            setProducto({
                codigo: productoEditar.codigo,
                descripcion: productoEditar.descripcion,
                unidad: productoEditar.unidad,
                ultimoPrecio: productoEditar.ultimoPrecio,
                activo: productoEditar.activo
            });

        } else {

            setProducto({
                codigo: "",
                descripcion: "",
                unidad: "",
                ultimoPrecio: "",
                activo: true
            });

        }

    }, [productoEditar, open]);
    const handleSave = () => {

        console.log(producto);
        onSave(producto);
        setProducto(productoInicial);
    };
    return (

        <Dialog
            open={open}
            onClose={onClose}
        >

            <DialogTitle>

                {productoEditar  ? "Editar Producto" : "Nuevo Producto"}

            </DialogTitle>

            <DialogContent>

                <Grid container spacing={2} sx={{ mt: 1 }}>

                    <Grid size={{ xs: 12 }}>

                        <TextField
                            label="Código"
                            fullWidth
                            value={producto.codigo}
                            onChange={(e) =>
                                setProducto({
                                    ...producto,
                                    codigo: e.target.value
                                })
                            }
                        />

                    </Grid>

                    <Grid size={{ xs: 12 }}>

                        <TextField
                            label="Descripción"
                            fullWidth
                            value={producto.descripcion}
                            onChange={(e) =>
                                setProducto({
                                    ...producto,
                                    descripcion: e.target.value
                                })
                            }
                        />

                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>

                        <TextField
                            label="Unidad"
                            fullWidth
                            value={producto.unidad}
                            onChange={(e) =>
                                setProducto({
                                    ...producto,
                                    unidad: e.target.value
                                })
                            }
                        />

                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>

                        <TextField
                            label="Último Precio"
                            type="number"
                            fullWidth
                            value={producto.ultimoPrecio}
                            onChange={(e) =>
                                setProducto({
                                    ...producto,
                                    ultimoPrecio: e.target.value
                                })
                            }
                        />

                    </Grid>

                    <Grid size={{ xs: 12 }}>

                        <FormControlLabel
                            control={
                                <Checkbox
                                    checked={producto.activo}

                                    onChange={(e) =>
                                        setProducto({
                                            ...producto,
                                            activo: e.target.checked
                                        })
                                    }
                                />
                            }
                            label="Activo"
                        />
                    </Grid>

                </Grid>

            </DialogContent>

            <DialogActions>

                <Button onClick={onClose}>

                    Cancelar

                </Button>

                <Button onClick={handleSave}
                    variant="contained"
                >

                    Guardar

                </Button>

            </DialogActions>

        </Dialog>

    );

}

export default ProductDialog;