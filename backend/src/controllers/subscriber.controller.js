import mongoose, { isValidObjectId } from "mongoose";
import { subscriber } from "../models/subscriber.model.js";
import { apierror } from "../utils/apierror.js";
import { apiresponse } from "../utils/apiresponse.js";
import { asynchandler } from "../utils/asynchandler.js";

const togglesubscription = asynchandler(async (req, res) => {
    const { channelid } = req.params;

    if (!isValidObjectId(channelid)) {
        throw new apierror(400, "invalid channel id");
    }

    if (channelid.toString() === req.user?._id.toString()) {
        throw new apierror(400, "you cannot subscribe to your own channel");
    }

    const existsubscription = await subscriber.findOne({
        subscriber: req.user?._id,
        channel: channelid
    });

    if (existsubscription) {
        await subscriber.findByIdAndDelete(existsubscription._id);
        return res.status(200).json(
            new apiresponse(200, { issubscribed: false }, "unsubscribed sucessfully")
        );
    }

    await subscriber.create({
        subscriber: req.user?._id,
        channel: channelid
    });

    return res.status(200).json(
        new apiresponse(200, { issubscribed: true }, "subscribed sucessfully")
    );
});

const getuserchannelsubscribers = asynchandler(async (req, res) => {
    const { channelid } = req.params;

    if (!isValidObjectId(channelid)) {
        throw new apierror(400, "invalid channel id");
    }

    const subscribers = await subscriber.aggregate([
        {
            $match: {
                channel: new mongoose.Types.ObjectId(channelid)
            }
        },
        {
            $lookup: {
                from: "users",
                localField: "subscriber",
                foreignField: "_id",
                as: "subscriberdetails",
                pipeline: [
                    {
                        $project: {
                            username: 1,
                            fullname: 1,
                            avatar: 1
                        }
                    }
                ]
            }
        },
        {
            $addFields: {
                subscriber: { $first: "$subscriberdetails" }
            }
        },
        {
            $project: {
                subscriber: 1,
                createdAt: 1
            }
        }
    ]);

    return res.status(200).json(
        new apiresponse(200, subscribers, "subscribers fetched sucessfully")
    );
});

const getsubscribedchannels = asynchandler(async (req, res) => {
    const { subscriberid } = req.params;

    if (!isValidObjectId(subscriberid)) {
        throw new apierror(400, "invalid subscriber id");
    }

    const subscribedchannels = await subscriber.aggregate([
        {
            $match: {
                subscriber: new mongoose.Types.ObjectId(subscriberid)
            }
        },
        {
            $lookup: {
                from: "users",
                localField: "channel",
                foreignField: "_id",
                as: "channeldetails",
                pipeline: [
                    {
                        $project: {
                            username: 1,
                            fullname: 1,
                            avatar: 1
                        }
                    }
                ]
            }
        },
        {
            $addFields: {
                channel: { $first: "$channeldetails" }
            }
        },
        {
            $project: {
                channel: 1,
                createdAt: 1
            }
        }
    ]);

    return res.status(200).json(
        new apiresponse(200, subscribedchannels, "subscribed channels fetched sucessfully")
    );
});

export {
    togglesubscription,
    getuserchannelsubscribers,
    getsubscribedchannels
};
