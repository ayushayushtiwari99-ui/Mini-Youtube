import { Router } from 'express';
import {
    getallvedios,
    publishvedio,
    getvediobyid,
    updatevedio,
    deletevedio,
    togglepublish
} from '../controllers/vedio.controller.js';
import { upload } from '../middlewares/multer.middleware.js';
import { verifyjwt } from '../middlewares/auth.middleware.js';

const router = Router();
router.use(verifyjwt);

router.route("/")
    .get(getallvedios)
    .post(
        upload.fields([
            { name: "vediofile", maxCount: 1 },
            { name: "thambnail", maxCount: 1 }
        ]),
        publishvedio
    );

router.route("/:vedioid")
    .get(getvediobyid)
    .delete(deletevedio)
    .patch(upload.single("thumbnail"), updatevedio);

router.route("/toggle/publish/:vedioid").patch(togglepublish);

export default router;
