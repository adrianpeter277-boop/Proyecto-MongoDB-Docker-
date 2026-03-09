import mongoose from "mongoose";

//mongoose.connect("mongodb://user:password@localhost/dam2db")

/*function sumar(x,y){
    return x + y;
}

const resta = function(x,y){
    return x-y;
}

const multiplicacion = (x,y) => x*y;*/


export const connectDB = async ()=>{
    try{
        await mongoose.connect("mongodb://root:root@127.0.0.1:27017/dam2db?authSource=admin")
        console.log("Conexion exitosa con MongoDB")
    }catch(error){
        console.log(error)
    }
         
}