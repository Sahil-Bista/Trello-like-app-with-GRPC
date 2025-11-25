import express from 'express';
import { validate } from '../../middleware/validationMiddleware';
import {
  createUserSchema,
  verifyGetUserSchema,
  verifyUserSchema,
} from '../../types/userTypes';
import { UserController } from '../../controller/userController';

const userController = new UserController();

export const Router = express.Router();

Router.post(
  '/register',
  validate(createUserSchema, 'body'),
  userController.createUser
);

Router.post(
  '/login',
  validate(verifyUserSchema, 'body'),
  userController.loginUser
);

Router.get('/', userController.getAllUsers);

Router.get('/id', validate(verifyGetUserSchema), userController.getUser);
