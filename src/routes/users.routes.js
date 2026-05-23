const express = require('express');

const router = express.Router();
const { verifyToken } = require('../middlewares/auth.middleware');
const {
    obtenerUsuarios,
    crearUsuario,
    actualizarUsuario,
    eliminarUsuario
} = require('../controllers/users.controller');

router.get('/', verifyToken, obtenerUsuarios);

router.post('/', verifyToken, crearUsuario);

router.put('/:id', verifyToken, actualizarUsuario);

router.delete('/:id', verifyToken, eliminarUsuario);

module.exports = router;