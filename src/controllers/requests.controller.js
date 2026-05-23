const { enviarCorreo } = require('../services/emailService');
const service = require('../services/requests.service');



const obtenerSolicitudes = async (req, res) => {
    try {
        const data = await service.getSolicitudes();
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const crearSolicitud = async (req, res) => {
    try {
        const data = await service.crearSolicitud(req.body);

        await enviarCorreo(
            'Solicitud creada',
            {
                titulo: req.body.titulo,
                descripcion: req.body.descripcion,
                usuario_id: req.body.usuario_id,
                categoria_id: req.body.categoria_id
            }
        );

        res.json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const actualizarSolicitud = async (req, res) => {
    try {
        const data = await service.actualizarSolicitud(req.params.id, req.body);

        await enviarCorreo(
            'Solicitud actualizada',
            {
                titulo: req.body.titulo,
                descripcion: req.body.descripcion,
                usuario_id: req.body.usuario_id,
                categoria_id: req.body.categoria_id
            }
        );

        res.json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const eliminarSolicitud = async (req, res) => {
    try {

        // 1. obtener datos antes de eliminar
        const solicitud = await service.getSolicitudById(req.params.id);

        // 2. eliminar (soft delete)
        const data = await service.eliminarSolicitud(req.params.id);

        // 3. enviar correo seguro
        await enviarCorreo(
            'Solicitud eliminada',
            solicitud || { id: req.params.id }
        );

        res.json(data);

    } catch (error) {
        console.log(error); // 👈 IMPORTANTE para ver el error real
        res.status(500).json({ message: error.message });
    }
};
const filtrarSolicitudes = async (req, res) => {

    try {

        const result =
            await service.filtrarSolicitudes(req.body);

        res.json(result);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });

    }

};
const getStats = async (req, res) => {

    try {

        const data = await service.getDashboardStats();

        res.json(data);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    obtenerSolicitudes,
    crearSolicitud,
    actualizarSolicitud,
    eliminarSolicitud,
    filtrarSolicitudes,
    getStats
};
