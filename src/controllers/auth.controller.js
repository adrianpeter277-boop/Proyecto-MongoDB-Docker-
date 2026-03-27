import User from "../models/user.model.js"
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const register = async(req, res) => {
    //res.send("Registrando JSON")
    //res.json(req.body)
    const{username, email, password} = req.body;
    const passwordHash = await bcrypt.hash(password, 10)
    console.log()
    const newUser = new User({
        username,
        email,
        password:passwordHash
    })
    const userSaved = await newUser.save()
    jwt.sign({
        id:userSaved._id
    },
        "dam2-2026"
    ,{
        expiresIn: "1d"
    },(err, token)=>{
        if(err) console.log(err);
        res.cookie('token',token)
        res.json(
            {message :"Usuario creado correctamente"}
        )
    })

    //res.json(userSaved)
};

export const login = (req, res) => {res.send("Verificando el JSON")};