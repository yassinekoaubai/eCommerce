const { PrismaClient } = require('../app/generated/prisma/client');

const prisma = new PrismaClient();

const createProduct = async (req, res, next) => {
    try {
        const {titre, description, prix, quantiteEnStock, sku} = req.body;
        const product = await prisma.product.create({
            data: {
                titre,
                description,
                prix,
                quantiteEnStock,
                sku
            }
        });
        res.json(product);
    } catch (err) {
        next(err);
    }
}

const getAllProducts = async (req, res, next) => {
    try {
        const products = await prisma.product.findMany();
        res.json(products);
    } catch (err) {
        next(err);
    }
}

const getOneProduct = async (req, res, next) => {
    try {
        const id = parseInt(req.params.id);
        const product = await prisma.product.findUnique({
            where: {
                id: id
            }
        });
        res.json(product)
    } catch (err) {
        next(err);
    }
}

const getProduct = async (id) => {
    try {
        const id = parseInt(req.params.id);
        const product = await prisma.product.findUnique({
            where: {
                id: id
            }
        });
        res.json(product)
    } catch (err) {
        next(err);
    }
}

const updateOneProduct = async (req, res, next) => {
    try {
        const id = parseInt(req.params.id);
        const {titre, description, prix, quantiteEnStock, sku} = req.body;
        const product = await prisma.product.update({
            where: {
                id: id
            },
            data: {
                titre,
                description,
                prix,
                quantiteEnStock,
                sku
            }
        });
        res.json(product);
    } catch (err) {
        next(err);
    }
}

const deleteProduct = async (req, res, next) => {
    try {
        const id =  parseInt(req.params.id);
        const product = await prisma.product.delete({
            where: {
                id: id
            }
        });
        res.json(product);
    } catch (err) {
        next(err);
    }
}

module.exports = { createProduct, getAllProducts, getOneProduct, updateOneProduct, deleteProduct };