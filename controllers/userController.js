const { PrismaClient } = require('../app/generated/prisma/client');

const prisma = new PrismaClient();

const createUser = async (req, res, next) => {
    const {nom, email, motDePasse, adresse} =  req.body;
    try {
        const user = await prisma.user.create({
            data: {
                nom,
                email,
                motDePasse,
                adresse
            }
        });
        res.json(user);
    } catch (err) {
        next(err);
    }
}

const getAllUsers = async (req, res, next) => {
    try {
        const users = await prisma.user.findMany();
        res.json(users);
    } catch (err) {
        next(err);
    }
}

const getOneUser = async (req, res, next) => {
    const id = parseInt(req.params.id);
    try {
        const user = await prisma.user.findUnique({
            where: {
                id: id,
            }
        });
        res.json(user);
    } catch (err) {
        next(err);
    }
}

const updateUser = async (req, res, next) => {
    const id = parseInt(req.params.id);
    const { nom, email, motDePasse, adresse } = req.body;
    try {
        const user = await prisma.user.update({
            where: {
                id: id,
            },
            data: {
                nom,
                email,
                motDePasse,
                adresse
            }
        });
        res.json(user);
    } catch (err) {
        next(err);
    }
}

const deletUser = async (req, res, next) => {
    const id = parseInt(req.params.id);
    try {
        const user = await prisma.user.delete({
            where: {
                id: id,
            }
        });
        res.json(user);
    } catch (err) {
        next(err);
    }
}

module.exports = { createUser, getAllUsers, getOneUser, updateUser, deletUser };