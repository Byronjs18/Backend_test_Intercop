const dashboardService = require('../services/dashboard.service');

const obtenerDashboard = async (req, res) => {

    try {

        const data = await dashboardService.getDashboard();

        res.json(data);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

module.exports = {
    obtenerDashboard
};