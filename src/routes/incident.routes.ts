import { Router } from 'express';
import { IncidentController } from '../controllers/incident.controller.js';

const router = Router();

router.get('/', (req, res) => IncidentController.getIncidents(req, res));
router.get(
  '/:id',
  (req, res, next) => IncidentController.getIncidentById(req, res, next)
);
router.post(
  '/',
  (req, res, next) => IncidentController.postIncident(req, res, next)
);
router.patch(
  '/:id',
  (req, res, next) => IncidentController.patchIncidentById(req, res, next)
);
router.delete(
  '/:id',
  (req, res, next) => IncidentController.deleteIncidentById(req, res, next)
);

export default router;
