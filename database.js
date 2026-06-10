const mongoose = require('mongoose');
const DB = 'mongodb+srv://santi98sena:Santiago9898@cluster02.cz5ml5l.mongodb.net/?appName=Cluster02';

mongoose.connect(DB)

.then(() => console.log('Conexión exitosa a la base de datos'))
.catch((error) => console.error('Error al conectar a la base de datos:', error));   
module.exports = mongoose;