const { sql } = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const login = async (correo, password) => {

    try {

        const result = await sql.query(`
            SELECT
                u.id,
                u.nombre,
                u.correo,
                u.password,
                u.rol_id,
                r.nombre AS rol
            FROM usuarios u
            INNER JOIN roles r ON u.rol_id = r.id
            WHERE u.correo = '${correo}'
            AND u.estado = 1
        `);

        const user = result.recordset[0];

        if (!user) {
            return { status: false, message: 'Usuario no encontrado' };
        }

        // const passwordValid = await bcrypt.compare(password, user.password);
        const passwordValid = password === user.password;
        if (!passwordValid) {
            return { status: false, message: 'Contraseña incorrecta' };
        }

        const token = jwt.sign(
            {
                id: user.id,
                nombre: user.nombre,
                rol: user.rol
            },
            process.env.JWT_SECRET,
            { expiresIn: '8h' }
        );

        return {
            status: true,
            token,
            user: {
                id: user.id,
                nombre: user.nombre,
                correo: user.correo,
                rol: user.rol
            }
        };

    } catch (error) {
        throw error;
    }
};

module.exports = {
    login
};