const Empleado=require('../models/empleado.models');
const empleadoCtrl={}
//Definir los controladres de empleado
//Metodo para obtener todos los empleados
empleadoCtrl.getEmpleados=async(req,res)=>{
    const empleados=await Empleado.find();
    res.json(empleados);
}

//Metodo para obtener un empleado por id
empleadoCtrl.getEmpleado=async(req,res)=>{
    const empleado=await Empleado.findById(req.params.id);
    if(!empleado){
        return res.status(404).json({message:'Empleado no encontrado'});
    }
    res.json(empleado);
}

//metodo para crear empleado
empleadoCtrl.createEmpleado=async(req,res)=>{
    const empleado=new Empleado(req.body);
    await empleado.save();
    res.json({message:'Empleado creado'});
}
//metodo para actualizar empleado
empleadoCtrl.updateEmpleado=async(req,res)=>{
    const {id} =req.params;
    const empleado={
        name:  req.body.name,
        position: req.body.position,
        office: req.body.office,
        salary: req.body.salary
    }
    await Empleado.findByIdAndUpdate(id,{$set: empleado},{new:true});
    res.json({message:'Empleado actualizado'});
}
//Metodo para aliminar empleado
empleadoCtrl.deleteEmpleado=async(req,res)=>{
    await Empleado.findByIdAndRemove(req.params.id);
    res.json({message:'Empleado eliminado'});
}

//Exportar el controlador
module.exports=empleadoCtrl;    