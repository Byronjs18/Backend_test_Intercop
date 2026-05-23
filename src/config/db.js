const sql = require('mssql');
require('dotenv').config();

const dbConfig = {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    server: process.env.DB_SERVER,
    database: process.env.DB_DATABASE,
    port: parseInt(process.env.DB_PORT),

    options: {
        trustServerCertificate: true,
        encrypt: false
    }
};

const connectDB = async () => {
    try {

        await sql.connect(dbConfig);

        console.log('SQL Server conectado');

    } catch (error) {

        console.log(error);

    }
};

module.exports = {
    sql,
    connectDB
};