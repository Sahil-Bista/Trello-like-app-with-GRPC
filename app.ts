import express from 'express';
import { Router } from './routes/api';

const app = express();

app.use(express.json());

app.use('/api', Router);

export default app;
