import { Box, Typography } from "@mui/material";
import ProductGrid from "../../components/products/ProductGrid";
import ProductToolbar from "../../components/products/ProductToolbar";
import ProductDialog from "../../components/products/ProductDialog";
import { useState } from "react";
import { useEffect } from "react";
import { getProducts, createProduct, updateProduct } from "../../services/productService";

function Products() {

    const [open, setOpen] = useState(false);
    const [productoSeleccionado, setProductoSeleccionado] = useState(null);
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

            handleClose();
            setProductoSeleccionado(null);


        } catch (error) {

            console.error(error);

        }

    };
    const handleEdit = (producto) => {
        console.log("Producto recibido:", producto);

        setProductoSeleccionado(producto);

        setOpen(true);

    };
    const [Productos, setProductos] = useState([]);
    useEffect(() => {

        cargarProductos();

    }, []);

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
            />
            <ProductGrid
                rows={Productos}
                onEdit={handleEdit}
            />
            <ProductDialog
                open={open}
                onClose={handleClose}
                onSave={handleSaveProduct}
                productoEditar={productoSeleccionado}
            />

        </Box>



    );

}

export default Products;