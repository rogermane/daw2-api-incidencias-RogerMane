import express from 'express';
import incidentRouter from './routes/incident.routes.js'

export const app = express();
const port = process.env.PORT;

app.use(express.json());
app.disable('x-powered-by');

app.use('/api/v1/incidents', incidentRouter);

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK' });
});

app.get('/', (req, res) => {
  res.send('Hello World!');
});
