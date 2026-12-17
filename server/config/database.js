import sql from "mssql/msnodesqlv8.js";
import dotenv from "dotenv";

dotenv.config();

const config = {
    connectionString:
        `Driver={${process.env.DB_DRIVER || "ODBC Driver 17 for SQL Server"}};` +
        `Server=${process.env.DB_SERVER};` +
        `Database=${process.env.DB_DATABASE};` +
        `Trusted_Connection=Yes;`,
};

export async function getConnection() {

    try {

        const pool = await sql.connect(config);

        console.log("✅ SQL Server conectado");

        return pool;

    } catch (error) {

        console.error("❌ Error al conectar con SQL Server:");
        console.error(error);

    }
}