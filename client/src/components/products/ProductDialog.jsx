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
    const [producto, setProducto] = useState(productoInicial);
    const [errors, setErrors] = useState({
        codigo: "",
        descripcion: "",
        unidad: "",
        ultimoPrecio: ""
    });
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
    const validarFormulario = () => {

        const nuevosErrores = {};

        if (!producto.codigo.trim()) {
            nuevosErrores.codigo = "El código es obligatorio";
        }

        if (!producto.descripcion.trim()) {
            nuevosErrores.descripcion = "La descripción es obligatoria";
        }

        if (!producto.unidad.trim()) {
            nuevosErrores.unidad = "La unidad es obligatoria";
        }

        if (
            producto.ultimoPrecio === "" ||
            Number(producto.ultimoPrecio) < 0
        ) {
            nuevosErrores.ultimoPrecio =
                "Ingrese un precio válido";
        }

        setErrors(nuevosErrores);

        return Object.keys(nuevosErrores).length === 0;

    };
    const handleChange = (campo, valor) => {

        setProducto({
            ...producto,
            [campo]: valor
        });

        setErrors({
            ...errors,
            [campo]: ""
        });

    };
    const handleSave = () => {
        if (!validarFormulario()) {
            return;
        }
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

                {productoEditar ? "Editar Producto" : "Nuevo Producto"}

            </DialogTitle>

            <DialogContent>

                <Grid container spacing={2} sx={{ mt: 1 }}>

                    <Grid size={{ xs: 12 }}>

                        <TextField
                            label="Código"
                            fullWidth
                            value={producto.codigo}
                            error={!!errors.codigo}
                            helperText={errors.codigo}
                            onChange={(e) =>
                                handleChange("codigo", e.target.value)
                            }
                        />

                    </Grid>

                    <Grid size={{ xs: 12 }}>

                        <TextField
                            label="Descripción"
                            fullWidth
                            value={producto.descripcion}
                            error={!!errors.descripcion}
                            helperText={errors.descripcion}
                            onChange={(e) =>
                                handleChange("descripcion", e.target.value)
                            }
                        />

                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>

                        <TextField
                            label="Unidad"
                            fullWidth
                            value={producto.unidad}
                            error={!!errors.unidad}
                            helperText={errors.unidad}
                            onChange={(e) =>
                                handleChange("unidad", e.target.value)
                            }
                        />

                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>

                        <TextField
                            label="Último Precio"
                            type="number"
                            fullWidth
                            value={producto.ultimoPrecio}
                            error={!!errors.ultimoPrecio}
                            helperText={errors.ultimoPrecio}
                            onChange={(e) =>
                                handleChange("ultimoPrecio", e.target.value)
                            }
                        />

                    </Grid>

                    <Grid size={{ xs: 12 }}>

                        <FormControlLabel
                            control={
                                <Checkbox
                                    checked={producto.activo}

                                    onChange={(e) =>
                                        handleChange("activo", e.target.checked)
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