// server.js
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const usuarioRoutes = require('./routes/usuario.routes');
const tarefasRoutes = require('./routes/tarefas.routes');

app.use('/api/usuarios', usuarioRoutes);
app.use('/api/tarefas', tarefasRoutes);

app.get('/', (req, res) => {
  res.status(200).send({
    message: 'API de Gerenciamento de Tarefas rodando. Acesse /api/usuarios e /api/tarefas',
  });
});

app.listen(port, () => {
  console.log(`Servidor escutando na porta ${port}`);
});