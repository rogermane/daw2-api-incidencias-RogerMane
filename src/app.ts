import express from 'express';
import incidentRouter from './routes/incident.routes.js';
import { errorHandler } from './middlewares/errorHandler.js';

export const app = express();

app.use(express.json());
app.disable('x-powered-by');

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use('/api/v1/incidents', incidentRouter);

app.use(errorHandler);
