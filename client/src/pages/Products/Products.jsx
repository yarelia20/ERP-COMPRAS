import { Box, Typography, Snackbar, Alert } from "@mui/material";
import ProductGrid from "../../components/products/ProductGrid";
import ProductToolbar from "../../components/products/ProductToolbar";
import ProductDialog from "../../components/products/ProductDialog";
import { useState } from "react";
import { useEffect } from "react";
import { getProducts, createProduct, updateProduct, deleteProduct } from "../../services/productService";
import  ConfirmDialog from "../../components/common/ConfirmDialog";

function Products() {

    const [open, setOpen] = useState(false);
    const [productoSeleccionado, setProductoSeleccionado] = useState(null);
    const [search, setSearch] = useState("");
    const [Productos, setProductos] = useState([]);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [productoEliminar, setProductoEliminar] = useState(null);

    console.log(search);
    const productosFiltrados = Productos.filter((producto) => {

        return (
            producto.codigo
                .toLowerCase()
                .includes(search.toLowerCase()) ||

            producto.descripcion
                .toLowerCase()
                .includes(search.toLowerCase())
        );

    });
    console.log(productosFiltrados);
    // Funciones
    const handleOpen = () => {
        setProductoSeleccionado(null);
        setOpen(true);
    };


    const handleClose = () => {
        setOpen(false);
    };

    const handleSaveProduct = async (producto) => {

        try {

            if (productoSeleccionado) {

                await updateProduct(productoSeleccionado.id, producto);

            } else {

                await createProduct(producto);

            }

            await cargarProductos();
            setSnackbar({
                open: true,
                message: productoSeleccionado
                    ? "Producto actualizado correctamente"
                    : "Producto creado correctamente",
                severity: "success"
            });
            handleClose();
            setProductoSeleccionado(null);


        } catch (error) {

            console.error(error);

        }

    };
    const handleDelete = async (producto) => {
        setProductoEliminar(producto);

        setConfirmOpen(true);
        try {

            await deleteProduct(id);

            await cargarProductos();

            setSnackbar({
                open: true,
                message: "Producto eliminado correctamente",
                severity: "success"
            });

        } catch (error) {

            console.error(error);

        }

    };
    const confirmDelete = async () => {

        try {

            await deleteProduct(productoEliminar.id);

            await cargarProductos();

            setSnackbar({
                open: true,
                message: "Producto eliminado correctamente",
                severity: "success"
            });

            setConfirmOpen(false);

            setProductoEliminar(null);

        } catch (error) {

            console.error(error);

        }

    };
    const handleEdit = (producto) => {
        console.log("Producto recibido:", producto);

        setProductoSeleccionado(producto);

        setOpen(true);

    };

    useEffect(() => {

        cargarProductos();

    }, []);
    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "success"
    });


    const cargarProductos = async () => {

        try {

            const data = await getProducts();

            setProductos(data);

        } catch (error) {

            console.error(error);

        }

    };
    return (

        <Box sx={{ p: 3 }}>

            <Typography
                variant="h5"
                sx={{ mb: 3 }}
            >
            </Typography>
            <ProductToolbar
                onNew={handleOpen}
                onSearch={setSearch}
            />
            <ProductGrid
                rows={productosFiltrados}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />
            <ProductDialog
                open={open}
                onClose={handleClose}
                onSave={handleSaveProduct}
                productoEditar={productoSeleccionado}
            />
            <ConfirmDialog
                open={confirmOpen}
                title="Eliminar producto"
                message={
                    productoEliminar
                        ? `¿Está seguro de eliminar el producto "${productoEliminar.descripcion}"?`
                        : ""
                }
                onCancel={() => {
                    setConfirmOpen(false);
                    setProductoEliminar(null);
                }}
                onConfirm={confirmDelete}
            />
            <Snackbar
                open={snackbar.open}
                autoHideDuration={3000}
                onClose={() =>
                    setSnackbar({
                        ...snackbar,
                        open: false
                    })
                }
            >
                <Alert
                    severity={snackbar.severity}
                    variant="filled"
                >
                    {snackbar.message}
                </Alert>
            </Snackbar>

        </Box>



    );

}

export default Products;