const { sql } = require('../config/db');

const getUsuarios = async () => {

    try {

        const result = await sql.query(`
            SELECT
                u.id,
                u.nombre,
                u.correo,
                r.nombre AS rol
            FROM usuarios u
            INNER JOIN roles r
                ON u.rol_id = r.id
            WHERE u.estado = 1
        `);

        return result.recordset;

    } catch (error) {

        throw error;

    }
};

const crearUsuario = async (usuario) => {

    const {
        nombre,
        correo,
        password,
        rol_id
    } = usuario;

    try {

        await sql.query(`
            INSERT INTO usuarios
            (
                nombre,
                correo,
                password,
                rol_id
            )
            VALUES
            (
                '${nombre}',
                '${correo}',
                '${password}',
                ${rol_id}
            )
        `);

        return {
            message: 'Usuario creado correctamente'
        };

    } catch (error) {

        throw error;

    }
};

/// Actualizar usuario
const actualizarUsuario = async (id, usuario) => {

    const {
        nombre,
        correo,
        rol_id
    } = usuario;

    try {

        await sql.query(`
            UPDATE usuarios
            SET
                nombre = '${nombre}',
                correo = '${correo}',
                rol_id = ${rol_id}
            WHERE id = ${id}
        `);

        return {
            message: 'Usuario actualizado correctamente'
        };

    } catch (error) {

        throw error;

    }
};
const eliminarUsuario = async (id) => {

    try {

        await sql.query(`
            UPDATE usuarios
            SET estado = 0
            WHERE id = ${id}
        `);

        return {
            message: 'Usuario eliminado correctamente'
        };

    } catch (error) {

        throw error;

    }
};

module.exports = {
    getUsuarios,
    crearUsuario,
    actualizarUsuario,
    eliminarUsuario

};