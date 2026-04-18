require('dotenv').config();
const express = require('express');
const path = require('path');
const { engine } = require('express-handlebars'); // 🔥 CAMBIO IMPORTANTE

const notFound = require('./middlewares/notFound');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

// ========================
// 🔥 MIDDLEWARE
// ========================
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// ========================
// 🔥 ARCHIVOS ESTÁTICOS
// ========================
app.use(express.static(path.join(__dirname, 'public')));

// ========================
// 🔥 HANDLEBARS (CON LAYOUT REAL)
// ========================
app.engine('hbs', engine({
    extname: '.hbs',
    defaultLayout: 'main', // 👈 usa main.hbs
    layoutsDir: path.join(__dirname, 'views/layouts')
}));

app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));

// ========================
// 🔥 RUTAS API
// ========================
app.use('/api/productos',  require('./routes/productos.routes'));
app.use('/api/bebidas',    require('./routes/bebidas.routes'));
app.use('/api/botanas',    require('./routes/botanas.routes'));
app.use('/api/clientes',   require('./routes/clientes.routes'));
app.use('/api/empleados',  require('./routes/empleados.routes'));
app.use('/api/ventas',     require('./routes/ventas.routes'));

// ========================
// 🔥 HOME
// ========================
app.get('/', (req, res) => {
  res.redirect('/docs');
});

// ========================
// 🔥 DOCUMENTACIÓN
// ========================
app.get('/docs', (req, res) => {
  const docsData = {
    titulo: "Bar API Docs",
    version: '1.0.0',
    port: process.env.PORT || 3001,
    date: new Date().toLocaleDateString('es-MX')
  };

  res.render('documentacion', docsData);
});

// ========================
// 🔥 ERRORES
// ========================
app.use(notFound);
app.use(errorHandler);

// 🚨 IMPORTANTE: NO app.listen AQUÍ
module.exports = app;