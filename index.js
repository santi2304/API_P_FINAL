const express = require('express');
const cors = require('cors');
const morgan = require ('morgan');
const app = express();
const {mongooseConnect} = require('./database');
app.set ('port', process.env.PORT || 3000);
app.use(morgan('dev'));
app.use(express.json());
app.use(cors({origin:'http://localhost:4200'}));

app.use('/empleados', require('./routes/empleado.routes'));
//Definir puerto de escucha
app.listen(app.get('port'), () => {
    console.log('Servidor escuchando en el puerto', app.get('port'));
})

 