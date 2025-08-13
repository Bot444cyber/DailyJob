import cors from 'cors';
import dotenv from 'dotenv';
import helmet from 'helmet';
import Route from './Routes/Route';
import Database from './Module/Database';
import express, { Application, Request, Response } from "express";

dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connection to the database
Database.getInstance().connect()
  .then(() => {
    console.log('Database connected successfully');
  })
  .catch((error) => {
    console.error('Database connection failed:', error);
  });

app.get('/', (req: Request, res: Response) => {
    res.send('Change me to your API root endpoint');
});

app.use('/api', Route);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

