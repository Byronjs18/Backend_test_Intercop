const categoriesService =
require('../services/categories.service');

const obtenerCategorias =
async (req, res) => {

    try {

        const categorias =
        await categoriesService.getCategorias();

        res.json(categorias);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

const crearCategoria =
async (req, res) => {

    try {

        const response =
        await categoriesService.crearCategoria(
            req.body
        );

        res.json(response);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

const actualizarCategoria =
async (req, res) => {

    try {

        const response =
        await categoriesService.actualizarCategoria(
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

const eliminarCategoria =
async (req, res) => {

    try {

        const response =
        await categoriesService.eliminarCategoria(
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
    obtenerCategorias,
    crearCategoria,
    actualizarCategoria,
    eliminarCategoria
};