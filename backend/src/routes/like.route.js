import { Router } from 'express';
import { togglevediolike, getlikedvedios } from '../controllers/like.controller.js';
import { verifyjwt } from '../middlewares/auth.middleware.js';

const router = Router();
router.use(verifyjwt);

router.route("/toggle/v/:vedioid").post(togglevediolike);
router.route("/vedios").get(getlikedvedios);

export default router;
