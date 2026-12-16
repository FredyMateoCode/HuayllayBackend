//Importamos la funcion obtenerUsuarioModelo.
const {obtenerPrograma} = require('../modelos/mostrarProgramaModelo.js');
/*Definimos el controlador de express: En controladores/mostrarProgramaControlador.js
para obtener los datos de la base de datos y enviarlos al frontend en formato Json.
• Los controladores administran las solicitudes GET, POST y otros:
• req = requerimiento HTTP desde el frontend.
• res = respuesta HTTP del servidor se enviará al frontend.
• err = maneja los errores
• return = utilizado para que el código siga ejecutandose.*/
const mostrarPrograma = (req, res) =>{
	obtenerPrograma((err, resultados)=>{
		if(err){
			console.error('❌ Error real en obtenerPrograma:', err);
			return res.status(500).json({error: 'Hubo un error al obtener los datos del programa', detalle: err.message});

		}
		/*De no existir error se renderiza los resultados en formato json para ser mostrados en el frontend.*/
		res.json(resultados);
		/*Mostrar los datos en consola no es recomendable ya que podría exponer datos*/
		console.log('Datos del Programa Obtenidos Correctamente', resultados);
	});
};

//Exportamos la función mostrar usuarios para que pueda ser accecible desde otros componentes del proyecto.
module.exports = { mostrarPrograma };