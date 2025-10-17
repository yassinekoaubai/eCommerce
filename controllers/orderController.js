const { PrismaClient } = require('../app/generated/prisma/client');
const prisma = new PrismaClient();

const createOrder = async (req, res, next) => {
    try {
        const id = parseInt(req.params.id);
        const productId = parseInt(req.params.productId);
        const quantite = parseInt(req.params.quantite);
        const { status, prixTotal } = req.body;
        const order = await prisma.order.create({
            data: {
                idUtilisateur: id,
                status,
                prixTotal,
                productOnOrder: {
                    create: {
                        idProduct: productId,
                        productQuantite: quantite
                    }
                }
            }
        });
        res.send(order);
    } catch (err) {
        console.log(err);
        next(err);
    }
}

const getOneOrder = async (req, res, next) => {
    try {
        const id = parseInt(req.params.id);
        const order = await prisma.order.findUnique({
            where: {
                id: id
            }
        });
        res.send(order);
    } catch (err) {
        next(err);
    }
}

const getAllOrder = async (req, res, next) => {
    try {
        const orders = await prisma.order.findMany();
        res.send(orders);
    } catch (err) {
        next(err);
    }
}

const updateOrder = async (req, res, next) => {
    try {
        const id = parseInt(req.params.id);
        const { status, prixTotal } = req.body;
        const quantite = parseInt(req.params.quantite);
        const order = await prisma.order.update({
            where: {
                id: id
            },
            data: {
                status,
                prixTotal
            }
        });
        res.json(order);
    } catch (err) {
        next(err);
    }
}

const deleteOrder = async (req, res, next) => {
    try {
        const id = parseInt(req.params.id);
        const order = await prisma.order.delete({
            where: {
                id: id
            }
        });
        res.json(order);
    } catch (err) {
        next(err);
    }
}





module.exports = { createOrder, getOneOrder, getAllOrder, updateOrder, deleteOrder };