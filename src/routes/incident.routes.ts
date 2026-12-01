import { Router } from 'express';
import { IncidentController } from '../controllers/incident.controller.js';

const router = Router();

router.get('/', (req, res) => IncidentController.getIncidents(req, res));
router.get('/:id', (req, res) => IncidentController.getIncidentById(req, res));
router.post('/', (req, res) => IncidentController.postIncident(req, res));

export default router;
