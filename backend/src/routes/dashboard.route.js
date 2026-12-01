import { Router } from 'express';
import { getchannelstats, getchannelvedios } from '../controllers/dashboard.controller.js';
import { verifyjwt } from '../middlewares/auth.middleware.js';

const router = Router();
router.use(verifyjwt);

router.route("/stats").get(getchannelstats);
router.route("/vedios").get(getchannelvedios);

export default router;
