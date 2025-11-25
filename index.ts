import { startServer } from './server';
import dotenv from 'dotenv';

dotenv.config();

const PORT = Number(process.env.PORT);

startServer(PORT);
