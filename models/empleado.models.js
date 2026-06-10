const mongoose = require('mongoose');
const EmpleadoSchema = new mongoose.Schema({
    name: {type: String, required: [true, 'El nombre es obligatorio'],trim: true

    },
    position: {type: String, required: [true, 'El cargo es obligatorio'],trim: true
    },
    office: {type: String, required: [true, 'La oficina es obligatoria'],trim: true

    },
    salary: {type: Number, required: [true, 'El salario es obligatorio'], min : [0, 'el salario debe ser un número negativo'] 

    }

})
{
timestamps: true
versionKey: false
}

module.exports = mongoose.model('Empleado', EmpleadoSchema);