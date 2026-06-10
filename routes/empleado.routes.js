const express = require('express');
const router = express.Router();
const empleadoCtrl = require('../controllers/empleado.controllers');  

// Definir las rutas para los empleados
router.get('/', empleadoCtrl.getEmpleados);
router.get('/:id', empleadoCtrl.getEmpleado);   
router.post('/', empleadoCtrl.createEmpleado);
router.put('/:id', empleadoCtrl.updateEmpleado);
router.delete('/:id', empleadoCtrl.deleteEmpleado);

module.exports = router; //exportar la ruta para ser utilizada en el archivo principal de la aplicación (app.js)
