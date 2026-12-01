import { Router } from 'express'
import {resisterUser,loginuser,logoutuser,refreshaccesstoken, changecurrentpassword, getcurrentuser, updateaccount, updateuseravatar, updateusercover, getuserchannel, getwatchhistory} from '../controllers/resister.controller.js';
import { upload } from '../middlewares/multer.middleware.js'
import { verifyjwt } from '../middlewares/auth.middleware.js';
const router = Router()

router.route("/register").post(
    upload.fields([
        {
            name: "avatar",
            maxCount: 1
        },
        {
            name: "coverimg",
            maxCount: 1
        }
    ])
    ,resisterUser)

router.route("/login").post(loginuser)

router.route("/logout").post(verifyjwt ,logoutuser)
router.route("/refresh").post(refreshaccesstoken)

router.route("/change-password").post(verifyjwt ,changecurrentpassword)
router.route("/user").post(verifyjwt ,getcurrentuser)
router.route("/update").patch(verifyjwt,updateaccount)
router.route("/updateavatar").patch(verifyjwt,upload.single("avatar"),updateuseravatar)
router.route("/updatecvi").patch(verifyjwt,upload.single("cover"),updateusercover)
router.route("/c/:username").get(verifyjwt,getuserchannel)
router.route("/history").get(verifyjwt,getwatchhistory)

export default router;