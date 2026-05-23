const authService = require('../services/auth.service');

const login = async (req, res) => {

    try {

        const { correo, password } = req.body;

        const response = await authService.login(correo, password);

        res.json(response);

    } catch (error) {

        res.status(500).json({ message: error.message });

    }
};

module.exports = { login };