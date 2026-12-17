// 1. IMPRTACIÓN DE LAS DEPENDENCIAS DENTRO DE CONSTANTES PARA EL USO POSTERIOR:
// (SERVIDOR) = Línea de código exclusivo para la configuración del SERVIDOR.
require ('dotenv').config();//Hacemos accecible las bariables de entorno ubicadas en .env (SERVIDOR).
require('./configuracion/conexion'); // solo para probar la conexión al arrancar el servidor.//(DATOS)
require('dotenv').config({ quiet: true }); //Desactivar los mensaje

const express = require ('express'); //Para crear el servidor backend (SERVIDOR).
const app = express(); //Instancia para que el servidor maneje rutas y peticiones HTTP (SERVIDOR).
const PORT = process.env.PORT || 4001; // Utilizará el puerto asignado por render ó el puerto local 5000 (SERVIDOR).
const cors = require('cors'); // Importa el paquete 'cors'

//Middlewares
// Habilita CORS para todas las solicitudes
app.use(cors());

// Middleware para que Express pueda leer cuerpos de solicitud en formato JSON(Uso con metodos POST y GET)
app.use(express.json());

/*Importación de rutas comprobadas para servir - Inicio*/
/**/
const mostrarUsuariosRuta = require ('./rutas/mostrarUsuariosRuta.js');//(DATOS)}
/*Importación de rutas comprobadas para servir - Fin*/

/*-------------------- SECCIÓN DE PRUEBA - IMPORTACIONES - INICIO---------->>>>>>>>>>>>>>>>>>>>>>>>>>>>*/
/**/
const mostrarProgramaRuta = require ('./rutas/mostrarProgramaRuta.js');//(DATOS)
const mostrarMagistralRuta = require ('./rutas/mostrarMagistralRuta.js');//(DATOS)
const mostrarSudanRuta = require ('./rutas/mostrarSudanRuta.js');//(DATOS)
const mostrarDevotoRuta = require ('./rutas/mostrarDevotoRuta.js');
const mostrarServiciosRuta = require ('./rutas/mostrarServiciosRuta.js');


/* Rutas servidas Comprobadas- Inicio*/
/*-------------------- SECCIÓN DE PRUEBA - IMPORTACIONES - FIN <<<<<<<<<<<<<<<<<<<<<-----------------*/


/* Rutas servidas Comprobadas- Inicio*/
/**/
app.use('/mostrarUsuarios', mostrarUsuariosRuta); //localhost:4001/mostrarUsuarios/usuariosHuayllay-(DATOS)
/* Rutas Servidas Comprobadas - Fin*/


/*------ INICIO SECCIÓN DE PRUEBAS - USO DE RUTAS Y OTROS ------------------------------------->>>>>>>>>>>>>>*/
/**/
app.use('/mostrarPrograma', mostrarProgramaRuta); //localhost:4001/mostrarPrograma/programaHuayllay-(DATOS)
app.use('/mostrarMagistral', mostrarMagistralRuta); //localhost:4001/mostrarMagistral/magistralHuayllay
app.use('/mostrarSudan', mostrarSudanRuta); //localhost:4001/mostrarSudan/sudanHuayllay
app.use('/mostrarDevoto', mostrarDevotoRuta); //localhost:4001/mostrarDevoto/devotoHuayllay
app.use('/mostrarServicios', mostrarServiciosRuta); //localhost:4001/mostrarServicios/serviciosHuayllay
/*------ FIN SECCIÓN DE PRUEBAS - USO DE RUTAS Y OTROS <<<<<<<<<<<<<<<---------------------------------------*/


//Netamente configuración del servidor con puerto dinámico para render y un puerto específico local: (SERVIDOR).
app.get('/', (req, res) => {
	res.send('Servidor Huayllay - Funcionando 2025 🚀🖥');
});
app.listen(PORT, '0.0.0.0', () => {
	console.log(`Servidor de <<Huayllay App 2025>> ejecutandose en el puerto ${PORT}`);
});
