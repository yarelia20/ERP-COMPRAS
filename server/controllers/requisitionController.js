import { getConnection } from "../config/database.js";

export const getRequisitions = async (req, res) => {

    try {

        const pool = await getConnection();

        const result = await pool.request().query(`
            SELECT
                Id AS id,
                Folio AS folio,
                Fecha AS fecha,
                Solicitante AS solicitante,
                Departamento AS departamento,
                Estatus AS estatus,
                Fulfilled AS fulfilled,
                Observaciones AS observaciones,
                TotalAmount AS totalAmount
            FROM dbo.Requisitions
            ORDER BY Id DESC
        `);

        res.json(result.recordset);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Error al obtener las requisicione"
        });

    }

};
export const getRequisitionItems = async (req, res) => {
    try {

        const { id } = req.params;

        const pool = await getConnection();

        const result = await pool.request()
            .input("RequisitionId", id)
            .query(`
                SELECT
                    RI.Id AS id,
                    RI.ProductId AS productId,
                    P.Codigo AS codigo,
                    P.Descripcion AS descripcion,
                    RI.Cantidad AS cantidad,
                    RI.PrecioUnitario AS precio,
                    RI.Cantidad * RI.PrecioUnitario AS importe
                FROM dbo.RequisitionItems RI
                INNER JOIN dbo.Productos P
                    ON P.Id = RI.ProductId
                WHERE RI.RequisitionId = @RequisitionId
                ORDER BY RI.Id
            `);

        res.json(result.recordset);

    } catch (error) {

        console.error("Error al obtener detalle:", error);

        res.status(500).json({
            message: "Error al obtener el detalle de la requisición"
        });
    }
};
export const updateRequisition = async (req, res) => {

    const { id } = req.params;

    const {
        fecha,
        solicitante,
        departamento,
        estatus,
        fulfilled,
        observaciones,
        totalAmount,
        items
    } = req.body;

    let transaction;

    try {

        const pool = await getConnection();

        transaction = new sql.Transaction(pool);

        await transaction.begin();

        // 1. ACTUALIZAR ENCABEZADO
        await new sql.Request(transaction)
            .input("Id", sql.Int, id)
            .input("Fecha", sql.Date, fecha)
            .input("Solicitante", sql.VarChar(100), solicitante)
            .input("Departamento", sql.VarChar(100), departamento)
            .input("Estatus", sql.VarChar(30), estatus)
            .input("Fulfilled", sql.Bit, fulfilled)
            .input("Observaciones", sql.VarChar(500), observaciones || "")
            .input("TotalAmount", sql.Decimal(18, 2), totalAmount)
            .query(`
                UPDATE dbo.Requisitions
                SET
                    Fecha = @Fecha,
                    Solicitante = @Solicitante,
                    Departamento = @Departamento,
                    Estatus = @Estatus,
                    Fulfilled = @Fulfilled,
                    Observaciones = @Observaciones,
                    TotalAmount = @TotalAmount
                WHERE Id = @Id
            `);


        // 2. ELIMINAR EL DETALLE ACTUAL
        await new sql.Request(transaction)
            .input("RequisitionId", sql.Int, id)
            .query(`
                DELETE FROM dbo.RequisitionItems
                WHERE RequisitionId = @RequisitionId
            `);


        // 3. VOLVER A INSERTAR LOS ITEMS
        for (const item of items) {

            await new sql.Request(transaction)
                .input("RequisitionId", sql.Int, id)
                .input("ProductId", sql.Int, item.productId)
                .input("Cantidad", sql.Decimal(18, 2), item.cantidad)
                .input("PrecioUnitario", sql.Decimal(18, 2), item.precio)
                .query(`
                    INSERT INTO dbo.RequisitionItems
                    (
                        RequisitionId,
                        ProductId,
                        Cantidad,
                        PrecioUnitario
                    )
                    VALUES
                    (
                        @RequisitionId,
                        @ProductId,
                        @Cantidad,
                        @PrecioUnitario
                    )
                `);
        }


        // 4. CONFIRMAR CAMBIOS
        await transaction.commit();

        res.json({
            message: "Requisition updated successfully"
        });

    } catch (error) {

        if (transaction) {
            try {
                await transaction.rollback();
            } catch (rollbackError) {
                console.error("Rollback error:", rollbackError);
            }
        }

        console.error("Error updating requisition:", error);

        res.status(500).json({
            message: "Error updating requisition"
        });
    }
};