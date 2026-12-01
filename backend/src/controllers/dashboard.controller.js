import mongoose from "mongoose";
import { vedio } from "../models/vedio.model.js";
import { subscriber } from "../models/subscriber.model.js";
import { apiresponse } from "../utils/apiresponse.js";
import { asynchandler } from "../utils/asynchandler.js";

const getchannelstats = asynchandler(async (req, res) => {
    const userid = req.user?._id;

    const totalsubscribers = await subscriber.countDocuments({
        channel: userid
    });

    const vediostats = await vedio.aggregate([
        {
            $match: {
                owner: new mongoose.Types.ObjectId(userid)
            }
        },
        {
            $lookup: {
                from: "likes",
                localField: "_id",
                foreignField: "vedio",
                as: "likes"
            }
        },
        {
            $group: {
                _id: null,
                totalvedios: { $sum: 1 },
                totalviews: { $sum: "$views" },
                totallikes: { $sum: { $size: "$likes" } }
            }
        }
    ]);

    const stats = {
        totalsubscribers,
        totalvedios: vediostats[0]?.totalvedios || 0,
        totalviews: vediostats[0]?.totalviews || 0,
        totallikes: vediostats[0]?.totallikes || 0
    };

    return res.status(200).json(
        new apiresponse(200, stats, "channel stats fetched sucessfully")
    );
});

const getchannelvedios = asynchandler(async (req, res) => {
    const userid = req.user?._id;

    const vedios = await vedio.find({ owner: userid }).sort({ createdAt: -1 });

    return res.status(200).json(
        new apiresponse(200, vedios, "channel vedios fetched sucessfully")
    );
});

export {
    getchannelstats,
    getchannelvedios
};
