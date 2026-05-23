const usersService =
require('../services/users.service');

const obtenerUsuarios =
async (req, res) => {

    try {

        const usuarios =
        await usersService.getUsuarios();

        res.json(usuarios);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

const crearUsuario =
async (req, res) => {

    try {

        const response =
        await usersService.crearUsuario(req.body);

        res.json(response);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};
const actualizarUsuario =
async (req, res) => {

    try {

        const response =
        await usersService.actualizarUsuario(
            req.params.id,
            req.body
        );

        res.json(response);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};
const eliminarUsuario =
async (req, res) => {

    try {

        const response =
        await usersService.eliminarUsuario(
            req.params.id
        );

        res.json(response);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

module.exports = {
    obtenerUsuarios,
    crearUsuario,
    actualizarUsuario,
    eliminarUsuario
};