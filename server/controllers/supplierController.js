import { getConnection } from "../config/database.js";

export const getSuppliers = async (req, res) => {

    try {

        const pool = await getConnection();

        const result = await pool.request().query(`
            SELECT
                Id AS id,
                NombreComercial AS nombre,
                RFC as RFC,
                Telefono as telefono,
                Email as correo,
                Activo as activo
            FROM Suppliers
        `);

        res.json(result.recordset);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Error al obtener los proveedores"
        });

    }

};
export const createSupplier = async (req, res) => {

    try {

        const {
            nombre,
            RFC,
            telefono,
            correo,
            activo
        } = req.body;

        const pool = await getConnection();

        await pool
            .request()
            .input("NombreComercial", nombre)
            .input("RFC", RFC)
            .input("Telefono", telefono)
            .input("Email", correo)
            .input("Activo", activo)
            .query(`
                INSERT INTO Suppliers
                (
                    NombreComercial,
                    RFC,
                    Telefono,
                    Email,
                    Activo
                )
                VALUES
                (
                    @NombreComercial,
                    @RFC,
                    @Telefono,
                    @Email,
                    @Activo
                )
            `);

        res.status(201).json({

            message: "Proveedor registrado"

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            message: "Error"

        });

    }

};

export const updateSupplier = async (req, res) => {

    try {

        const { id } = req.params;
        const {
            nombre,
            RFC,
            telefono,
            correo,
            activo
        } = req.body;

        const pool = await getConnection();

        await pool
            .request()
            .input("Id", id)
            .input("NombreComercial", nombre)
            .input("RFC", RFC)
            .input("Telefono", telefono)
            .input("Email", correo)
            .input("Activo", activo)
            .query(`
                update Suppliers
                set
                   NombreComercial = @NombreComercial,
                    RFC = @RFC,
                   Telefono = @Telefono,
                    Email = @Email,
                    Activo = @Activo
                where id = @Id
            `);

        res.status(201).json({

            message: "Proveedor Actualizado"

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            message: "Error al actualizar el proveedor"

        });

    }

};

export const deleteSupplier = async (req, res) => {

    try {

        const { id } = req.params;

        const pool = await getConnection();

        await pool
            .request()
            .input("Id", id)
            .query(`
                DELETE FROM Suppliers
                WHERE Id = @Id
            `);

        res.json({
            message: "Proveedor eliminado"
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Error al eliminar Proveedor"
        });

    }

};