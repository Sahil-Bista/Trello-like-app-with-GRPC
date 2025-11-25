import { UserService } from '../services/UserService';
import { Request, Response } from 'express';
import { CreateUserDTO, VerifyUserDTO } from '../types/userTypes';
import { HttpError } from '../utils/CustomError';

export class UserController {
  private userService: UserService;

  constructor() {
    this.userService = new UserService();
  }

  createUser = async (
    req: Request<{}, {}, CreateUserDTO>,
    res: Response
  ): Promise<void> => {
    try {
      const user = await this.userService.createUser(req.body);
      res.status(201).json(user);
    } catch (err: unknown) {
      if (err instanceof Error) {
        res.status(400).json({ error: err.message });
      } else {
        res.status(500).json({ error: 'Unexpected error' });
      }
    }
  };

  getUser = async (
    req: Request<{ id: string }>,
    res: Response
  ): Promise<void> => {
    try {
      const user = await this.userService.getUserById(req.params.id);
      res.json(user);
    } catch (error: unknown) {
      if (error instanceof Error) {
        res.status(404).json({ error: error.message });
      } else {
        res.status(500).json({ error: 'Unexpected error' });
      }
    }
  };

  getAllUsers = async (_req: Request, res: Response): Promise<void> => {
    const users = await this.userService.getAllUsers();
    res.json(users);
  };

  loginUser = async (
    req: Request<{}, {}, VerifyUserDTO>,
    res: Response
  ): Promise<void> => {
    try {
      const user = await this.userService.verifyUser(req.body);
      if (!user) {
        res.status(401).json({ valid: false });
        return;
      }
      const accessToken = this.userService.createAccessToken(user);
      res.status(200).json({ accessToken });
    } catch (error: unknown) {
      if (error instanceof HttpError) {
        res.status(error.statusCode).json({ error: error.message });
      } else if (error instanceof Error) {
        res.status(500).json({ error: error.message });
      } else {
        res.status(500).json({ error: 'Unexpected error' });
      }
    }
  };
}
