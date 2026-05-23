const express = require('express');
const router = express.Router();

const {
    obtenerSolicitudes,
    crearSolicitud,
    actualizarSolicitud,
    eliminarSolicitud,
    filtrarSolicitudes,
    getStats
} = require('../controllers/requests.controller');

router.get('/', obtenerSolicitudes);

router.post('/', crearSolicitud);

router.put('/:id', actualizarSolicitud);

router.delete('/:id', eliminarSolicitud);

router.post('/filtro', filtrarSolicitudes);

router.get('/dashboard', getStats);

module.exports = router;