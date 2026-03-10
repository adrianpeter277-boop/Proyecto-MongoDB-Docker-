import jwt from 'jsonwebtoken'
import {TOKEN_SECRET} from '../config.js'

export function crearAccesoToken(payload){
    jwt.sign({
            payload
        },
            "dam2-2026"
        ,{
            expiresIn: "1d"
        },(err, token)=>{
            if(err) console.log(err);
            //res.json(message: "Usuario creado correctamente");
        })
}