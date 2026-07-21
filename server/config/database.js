import sql from "mssql";

const config = {
    server: "127.0.0.1",
    database: "ERP_LITE",
    user: 'sa',
    password:'123459',
    
    options: {
        instanceName: 'SQLEXPRESS',
        trustedConnection: true,
        trustServerCertificate: true
    }
};

export async function getConnection() {

    try {

        const pool = await sql.connect(config);

        console.log("✅ SQL Server conectado");

        return pool;

    } catch (error) {

        console.error(error);

    }

}