const { sql } = require('../config/db');

const getDashboard = async () => {

    try {

        const result = await sql.query(`
            SELECT 
                (SELECT COUNT(*) FROM usuarios WHERE estado = 1) AS totalUsuarios,
                (SELECT COUNT(*) FROM categorias WHERE estado = 1) AS totalCategorias,
                (SELECT COUNT(*) FROM solicitudes WHERE estado = 1) AS totalSolicitudesActivas,
                (SELECT COUNT(*) FROM solicitudes WHERE estado = 0) AS totalSolicitudesInactivas
        `);

        return result.recordset[0];

    } catch (error) {
        throw error;
    }
};

module.exports = {
    getDashboard
};