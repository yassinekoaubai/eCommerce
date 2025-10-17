const { createUser, getAllUsers, getOneUser, updateUser, deletUser }  = require('../controllers/userController');
const { Router } = require('express');

const userRouter = Router();
// create a new user
userRouter.post('/', createUser);

// get all users
userRouter.get('/', getAllUsers);

// get one user 
userRouter.get('/:id', getOneUser);

// update a user
userRouter.put('/:id', updateUser);

// delet a user
userRouter.delete('/:id', deletUser);

module.exports = { userRouter };
