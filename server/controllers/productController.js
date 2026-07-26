import { getConnection } from "../config/database.js";

//obtener la lista
export const getProducts = async (req, res) => {

    try {

        const pool = await getConnection();

        const result = await pool.request().query(`
            SELECT
                Id AS id,
                Codigo AS codigo,
                Descripcion as descripcion,
                Unidad as unidad,
                UltimoPrecio as ultimoPrecio,
                Activo as activo
            FROM Productos
        `);

        res.json(result.recordset);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Error al obtener productos"
        });

    }

};
export const createProduct = async (req, res) => {

    try {

        const {
            codigo,
            descripcion,
            unidad,
            ultimoPrecio,
            activo
        } = req.body;

        const pool = await getConnection();

        await pool
            .request()
            .input("Codigo", codigo)
            .input("Descripcion", descripcion)
            .input("Unidad", unidad)
            .input("UltimoPrecio", ultimoPrecio)
            .input("Activo", activo)
            .query(`
                INSERT INTO Productos
                (
                    Codigo,
                    Descripcion,
                    Unidad,
                    UltimoPrecio,
                    Activo
                )
                VALUES
                (
                    @Codigo,
                    @Descripcion,
                    @Unidad,
                    @UltimoPrecio,
                    @Activo
                )
            `);

        res.status(201).json({

            message: "Producto creado"

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            message: "Error"

        });

    }

};
export const updateProduct = async (req, res) => {

    try {

        const { id } = req.params;

        const {
            codigo,
            descripcion,
            unidad,
            ultimoPrecio,
            activo
        } = req.body;

        const pool = await getConnection();

        await pool
            .request()
            .input("Id", id)
            .input("Codigo", codigo)
            .input("Descripcion", descripcion)
            .input("Unidad", unidad)
            .input("UltimoPrecio", ultimoPrecio)
            .input("Activo", activo)
            .query(`
                UPDATE Productos
                SET
                    Codigo = @Codigo,
                    Descripcion = @Descripcion,
                    Unidad = @Unidad,
                    UltimoPrecio = @UltimoPrecio,
                    Activo = @Activo
                WHERE Id = @Id
            `);

        res.json({

            message: "Producto actualizado"

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            message: "Error al actualizar producto"

        });

    }

};
export const deleteProduct = async (req, res) => {

    try {

        const { id } = req.params;

        const pool = await getConnection();

        await pool
            .request()
            .input("Id", id)
            .query(`
                DELETE FROM Productos
                WHERE Id = @Id
            `);

        res.json({
            message: "Producto eliminado"
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Error al eliminar producto"
        });

    }

};