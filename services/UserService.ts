import { Repository } from 'typeorm';
import { AppDataSource } from '../config/data-source';
import { User } from '../model/User';
import { CreateUserDTO, UserResponse, VerifyUserDTO } from '../types/userTypes';
import { HttpError } from '../utils/CustomError';
import jwt from 'jsonwebtoken';

export class UserService {
  private userRepo: Repository<User>;

  private toResponse(user: User): UserResponse {
    const { id, name, email, createdAt } = user;
    return { id, name, email, createdAt };
  }

  constructor() {
    this.userRepo = AppDataSource.getRepository(User);
  }

  async createUser(data: CreateUserDTO): Promise<UserResponse> {
    const existing = await this.userRepo.findOne({
      where: { email: data.email },
    });
    if (existing) throw new HttpError('Email already exists', 409);

    const user = this.userRepo.create(data);
    const saved = await this.userRepo.save(user);

    return this.toResponse(saved);
  }

  async getUserById(id: string): Promise<UserResponse> {
    const user = await this.userRepo.findOne({ where: { id } });
    if (!user) throw new HttpError('User not found', 404);
    return this.toResponse(user);
  }

  async getAllUsers(): Promise<UserResponse[]> {
    const users = await this.userRepo.find();
    return users.map((user) => this.toResponse(user));
  }

  async verifyUser(data: VerifyUserDTO): Promise<UserResponse | null> {
    const user = await this.userRepo.findOne({ where: { email: data.email } });
    if (!user || user.password !== data.password) return null;
    return this.toResponse(user);
  }

  createAccessToken(data: UserResponse): string {
    const secret = process.env.ACCESS_TOKEN_SECRET;
    if (!secret) throw new Error('ACCESS_TOKEN_SECRET is not defined');
    const accessToken = jwt.sign(
      {
        UserInfo: {
          user: data.id,
        },
      },
      secret,
      {
        expiresIn: '15m',
      }
    );
    return accessToken;
  }
}
