const { sql } = require('../config/db');

const getSolicitudes = async () => {

    try {

        const result = await sql.query(`
            SELECT
                s.id,
                s.titulo,
                s.descripcion,
                s.estado,
                s.fecha_creacion,
                u.nombre AS usuario,
                c.nombre AS categoria
            FROM solicitudes s
            INNER JOIN usuarios u ON s.usuario_id = u.id
            INNER JOIN categorias c ON s.categoria_id = c.id
            WHERE s.estado = 1
        `);

        return result.recordset;

    } catch (error) {
        throw error;
    }
};

const crearSolicitud = async (data) => {

    const {
        titulo,
        descripcion,
        usuario_id,
        categoria_id
    } = data;

    try {

        // 1. INSERT SOLICITUD
        await sql.query(`
            INSERT INTO solicitudes
            (titulo, descripcion, usuario_id, categoria_id, estado, fecha_creacion)
            VALUES
            (
                '${titulo}',
                '${descripcion}',
                ${usuario_id},
                ${categoria_id},
                1,
                GETDATE()
            )
        `);

        // 2. OBTENER USUARIO
        const userResult = await sql.query(`
            SELECT correo, nombre
            FROM usuarios
            WHERE id = ${usuario_id}
        `);

        const user = userResult.recordset[0];

        return { message: 'Solicitud creada correctamente' };

    } catch (error) {
        throw error;
    }
};

const actualizarSolicitud = async (id, data) => {

    const {
        titulo,
        descripcion,
        usuario_id,
        categoria_id
    } = data;

    try {

        await sql.query(`
            UPDATE solicitudes
            SET
                titulo = '${titulo}',
                descripcion = '${descripcion}',
                usuario_id = ${usuario_id},
                categoria_id = ${categoria_id}
            WHERE id = ${id}
        `);

        return { message: 'Solicitud actualizada correctamente' };

    } catch (error) {
        throw error;
    }
};


const eliminarSolicitud = async (id) => {
    try {

        await sql.query(`
            UPDATE solicitudes
            SET estado = 0
            WHERE id = ${id}
        `);

        return { message: 'Solicitud eliminada correctamente' };

    } catch (error) {
        throw error;
    }
};
const filtrarSolicitudes = async (filters) => {

    const {
        estado,
        categoria_id,
        fecha_inicio,
        fecha_fin
    } = filters;

    try {

        let query = `
            SELECT
                s.id,
                s.titulo,
                s.descripcion,
                s.estado,
                s.fecha_creacion,
                u.nombre AS usuario,
                c.nombre AS categoria
            FROM solicitudes s
            INNER JOIN usuarios u ON s.usuario_id = u.id
            INNER JOIN categorias c ON s.categoria_id = c.id
            WHERE 1=1
        `;
        if (
            estado !== undefined &&
            estado !== null &&
            estado !== ''
        ) {
            query += ` AND s.estado = ${estado}`;
        }

        if (
            categoria_id !== undefined &&
            categoria_id !== null &&
            categoria_id !== ''
        ) {
            query += ` AND s.categoria_id = ${categoria_id}`;
        }

        if (fecha_inicio && fecha_fin) {
            query += `
                AND CAST(s.fecha_creacion AS DATE)
                BETWEEN '${fecha_inicio}' AND '${fecha_fin}'
            `;
        }

        const result = await sql.query(query);

        return result.recordset;

    } catch (error) {
        throw error;
    }
};
const getDashboardStats = async () => {

    try {

        const result = await sql.query(`
            SELECT
                COUNT(*) AS total,
                SUM(CASE WHEN estado = 1 THEN 1 ELSE 0 END) AS activas,
                SUM(CASE WHEN estado = 0 THEN 1 ELSE 0 END) AS inactivas
            FROM solicitudes
        `);

        return result.recordset[0];

    } catch (error) {
        throw error;
    }
};
const getSolicitudById = async (id) => {
    const result = await sql.query(`
        SELECT * FROM solicitudes WHERE id = ${id}
    `);

    return result.recordset[0];
};
module.exports = {
    getSolicitudes,
    crearSolicitud,
    actualizarSolicitud,
    eliminarSolicitud,
    filtrarSolicitudes,
    getDashboardStats,
    getSolicitudById
};