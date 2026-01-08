/**
* Servidor de aplicaciones de estacionamiento
*
* Configuración principal del servidor Express para la API de gestión de estacionamiento
* Características:
* - API RESTful para la gestión de zonas y plazas
* - Encabezados de seguridad mediante Helmet
* - CORS habilitado para la comunicación frontend
* - Middleware de gestión de errores
*
* Seguridad: La información de la versión se oculta mediante el middleware de Helmet
*/

const express = require('express');
const bodyParser = require('body-parser');
const helmet = require('helmet');
const zonesRoutes = require('./routes/zones');
const spacesRoutes = require('./routes/spaces');

const app = express();
const port = process.env.PORT || 3000;

// Middleware de Seguridad
app.use(helmet());
app.use(helmet.hidePoweredBy());

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  next();
});

// Rutas
app.use('/zones', zonesRoutes);
app.use('/spaces', spacesRoutes);

/**
* Middleware de gestión de errores
* Detecta y registra todos los errores del servidor
* Devuelve un mensaje de error genérico al cliente para evitar la divulgación de información
*
 * @param {Error} err - El objeto de error
 * @param {Object} req - Objeto de solicitud Express
 * @param {Object} res - Onjeto de respuesta Express
 * @param {Function} next - Siguiente función de middleware Express
 */
app.use((err, req, res, next) => {
  console.error(err.stack);
  // Enviar mensaje de error genérico para evitar la divulgación de información
  res.status(500).send('Internal Server Error');
});

/**
* Inicio del servidor
* Inicializa el servidor Express en el puerto configurado
*/
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});