import { Router } from 'express';
import {
    getvediocomments,
    addcomment,
    updatecomment,
    deletecomment
} from '../controllers/comment.controller.js';
import { verifyjwt } from '../middlewares/auth.middleware.js';

const router = Router();
router.use(verifyjwt);

router.route("/:vedioid").get(getvediocomments).post(addcomment);
router.route("/c/:commentid").delete(deletecomment).patch(updatecomment);

export default router;
