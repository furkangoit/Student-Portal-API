import express from 'express';
import cors from 'cors';
import pino from 'pino-http';
import cookieParser from 'cookie-parser';
import studentRouter from './routers/students.js';
import authRouter from './routers/auth.js';
import { swaggerDocs } from './middlewares/swaggerDocs.js'; // 👈 BU SATIR ÖNEMLİ

export const setupServer = () => {
  const app = express();

  app.use(cors());
  app.use(cookieParser());
  app.use(express.json());
  app.use(pino({ transport: { target: 'pino-pretty' } }));

  app.get('/', (req, res) => {
    res.json({ message: 'Student Portal API is running!' });
  });

  // 👈 BU SATIR ÖNEMLİ: Swagger'ı burada bağlıyoruz
  app.use('/api-docs', swaggerDocs());

  app.use('/students', studentRouter);
  app.use('/auth', authRouter);

  app.use((req, res, next) => {
    res.status(404).json({ message: 'Not found' });
  });

  app.use((err, req, res, next) => {
    const status = err.status || 500;
    res.status(status).json({
      status,
      message: err.message,
      data: err.data || null,
    });
  });

  return app;
};