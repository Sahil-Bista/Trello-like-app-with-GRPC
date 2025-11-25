import { z } from 'zod';

export const createUserSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters long'),
});

export const verifyUserSchema = z.object({
  email: z.email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters long'),
});

export const verifyGetUserSchema = z.object({
  id: z.uuidv4('Must be a valid uuid'),
});

export type CreateUserDTO = z.infer<typeof createUserSchema>;
export type VerifyUserDTO = z.infer<typeof verifyUserSchema>;

export interface UserResponse {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
}
