require('dotenv').config();
const express = require('express');

const cors = require('cors');

require('dotenv').config();

const { connectDB } =
require('./src/config/db');

const usersRoutes =
require('./src/routes/users.routes');

const categoriesRoutes =
require('./src/routes/categories.routes');

const requestsRoutes =
require('./src/routes/requests.routes');

const authRoutes =
require('./src/routes/auth.routes');

const dashboardRoutes =
require('./src/routes/dashboard.routes');

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use('/api/usuarios', usersRoutes);
app.use('/api/categorias', categoriesRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/solicitudes', requestsRoutes);
app.use('/api/dashboard', dashboardRoutes);


app.get('/', (req, res) => {
    res.send('API INTERCOP funcionando');
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});