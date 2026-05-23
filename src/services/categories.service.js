const { sql } = require('../config/db');

const getCategorias = async () => {

    try {

        const result = await sql.query(`
            SELECT
                id,
                nombre,
                descripcion
            FROM categorias
            WHERE estado = 1
        `);

        return result.recordset;

    } catch (error) {

        throw error;

    }
};

const crearCategoria = async (categoria) => {

    const {
        nombre,
        descripcion
    } = categoria;

    try {

        await sql.query(`
            INSERT INTO categorias
            (
                nombre,
                descripcion
            )
            VALUES
            (
                '${nombre}',
                '${descripcion}'
            )
        `);

        return {
            message: 'Categoría creada correctamente'
        };

    } catch (error) {

        throw error;

    }
};

const actualizarCategoria = async (id, categoria) => {

    const {
        nombre,
        descripcion
    } = categoria;

    try {

        await sql.query(`
            UPDATE categorias
            SET
                nombre = '${nombre}',
                descripcion = '${descripcion}'
            WHERE id = ${id}
        `);

        return {
            message: 'Categoría actualizada correctamente'
        };

    } catch (error) {

        throw error;

    }
};

const eliminarCategoria = async (id) => {

    try {

        await sql.query(`
            UPDATE categorias
            SET estado = 0
            WHERE id = ${id}
        `);

        return {
            message: 'Categoría eliminada correctamente'
        };

    } catch (error) {

        throw error;

    }
};
const getCategoriaById = async (id) => {

    const result = await sql.query(`
        SELECT nombre 
        FROM categorias 
        WHERE id = ${id}
    `);

    return result.recordset[0];
};

module.exports = {
    getCategorias,
    crearCategoria,
    actualizarCategoria,
    eliminarCategoria,
    getCategoriaById
};