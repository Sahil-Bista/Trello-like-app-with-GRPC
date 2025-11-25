import app from './app';
import { AppDataSource } from './config/data-source';

let server;

export const startServer = async (PORT: Number) => {
  try {
    await AppDataSource.initialize();
    console.log('PostgreSQL connected');
    server = app.listen(PORT, () => {
      console.log(`App is listening on PORT ${PORT}`);
    });
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
};
