import sql from "mssql";

const config = {
    server: 'DESKTOP-525440C',
    database: "ERPLite",
    user: 'sa',
    password:'123456789',
    
    options: {
        instanceName: 'SQLEXPRESS',
        trustedConnection: false,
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