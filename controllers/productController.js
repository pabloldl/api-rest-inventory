const Product = require("../models/Product");

exports.getProducts = async (req,res) => {

    try{
        const products = await Product.find();
        res.json(products);
    }catch(err){
        res.status(500).json(err);
    }

};

exports.getProduct = async (req,res) => {

    try{

        const product = await Product.findById(req.params.id);

        if(!product){
            return res.status(404).json({msg:"Producto no encontrado"});
        }

        res.json(product);

    }catch(err){
        res.status(500).json(err);
    }
};

exports.createProduct = async (req,res) => {

    try{

        const product = new Product(req.body);

        await product.save();

        res.status(201).json(product);

    }catch(err){
        res.status(500).json(err);
    }
};

exports.updateProduct = async (req,res) => {

    try{

        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        );

        res.json(product);

    }catch(err){
        res.status(500).json(err);
    }
};

exports.deleteProduct = async (req,res) => {

    try{

        await Product.findByIdAndDelete(req.params.id);

        res.json({msg:"Producto eliminado"});

    }catch(err){
        res.status(500).json(err);
    }
};