import mongoose, { isValidObjectId } from "mongoose";
import { like } from "../models/like.model.js";
import { apierror } from "../utils/apierror.js";
import { apiresponse } from "../utils/apiresponse.js";
import { asynchandler } from "../utils/asynchandler.js";

const togglevediolike = asynchandler(async (req, res) => {
    const { vedioid } = req.params;

    if (!isValidObjectId(vedioid)) {
        throw new apierror(400, "invalid vedio id");
    }

    const existlike = await like.findOne({
        vedio: vedioid,
        likedby: req.user?._id
    });

    if (existlike) {
        await like.findByIdAndDelete(existlike._id);
        return res.status(200).json(
            new apiresponse(200, { isliked: false }, "vedio unliked sucessfully")
        );
    }

    await like.create({
        vedio: vedioid,
        likedby: req.user?._id
    });

    return res.status(200).json(
        new apiresponse(200, { isliked: true }, "vedio liked sucessfully")
    );
});

const getlikedvedios = asynchandler(async (req, res) => {
    const likedvedios = await like.aggregate([
        {
            $match: {
                likedby: new mongoose.Types.ObjectId(req.user?._id)
            }
        },
        {
            $lookup: {
                from: "vedios",
                localField: "vedio",
                foreignField: "_id",
                as: "vediodetails",
                pipeline: [
                    {
                        $lookup: {
                            from: "users",
                            localField: "owner",
                            foreignField: "_id",
                            as: "ownerdetails",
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
                            owner: { $first: "$ownerdetails" }
                        }
                    },
                    {
                        $project: {
                            ownerdetails: 0
                        }
                    }
                ]
            }
        },
        {
            $unwind: "$vediodetails"
        },
        {
            $replaceRoot: {
                newRoot: "$vediodetails"
            }
        }
    ]);

    return res.status(200).json(
        new apiresponse(200, likedvedios, "liked vedios fetched sucessfully")
    );
});

export {
    togglevediolike,
    getlikedvedios
};
