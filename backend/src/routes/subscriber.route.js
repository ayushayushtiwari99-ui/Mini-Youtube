import { Router } from 'express';
import {
    togglesubscription,
    getuserchannelsubscribers,
    getsubscribedchannels
} from '../controllers/subscriber.controller.js';
import { verifyjwt } from '../middlewares/auth.middleware.js';

const router = Router();
router.use(verifyjwt);

router.route("/c/:channelid").post(togglesubscription).get(getuserchannelsubscribers);
router.route("/u/:subscriberid").get(getsubscribedchannels);

export default router;
