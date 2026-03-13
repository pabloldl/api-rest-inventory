const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req,res) => {

    const {username,password} = req.body;

    try{

        const hashedPassword = await bcrypt.hash(password,10);

        const user = new User({
            username,
            password: hashedPassword
        });

        await user.save();

        res.json({msg:"Usuario creado"});

    }catch(err){
        res.status(500).json(err);
    }
};

exports.login = async (req,res) => {

    const {username,password} = req.body;

    try{

        const user = await User.findOne({username});

        if(!user){
            return res.status(400).json({msg:"Usuario no encontrado"});
        }

        const valid = await bcrypt.compare(password,user.password);

        if(!valid){
            return res.status(400).json({msg:"Contraseña incorrecta"});
        }

        const token = jwt.sign(
            {id:user._id},
            process.env.JWT_SECRET,
            {expiresIn:"1h"}
        );

        res.json({token});

    }catch(err){
        res.status(500).json(err);
    }
};