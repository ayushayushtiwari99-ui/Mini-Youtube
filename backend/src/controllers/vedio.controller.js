import mongoose, { isValidObjectId } from "mongoose";
import { vedio } from "../models/vedio.model.js";
import { User } from "../models/user.model.js";
import { apierror } from "../utils/apierror.js";
import { apiresponse } from "../utils/apiresponse.js";
import { asynchandler } from "../utils/asynchandler.js";
import { cloudupload } from "../utils/cloudinary.js";

const getallvedios = asynchandler(async (req, res) => {
    const { page = 1, limit = 10, query, sortby = "createdAt", sorttype = "desc", userid } = req.query;

    const pipeline = [];

    if (query) {
        pipeline.push({
            $match: {
                $or: [
                    { title: { $regex: query, $options: "i" } },
                    { description: { $regex: query, $options: "i" } }
                ]
            }
        });
    }

    if (userid) {
        if (!isValidObjectId(userid)) {
            throw new apierror(400, "invalid user id");
        }
        pipeline.push({
            $match: {
                owner: new mongoose.Types.ObjectId(userid)
            }
        });
    }

    pipeline.push({
        $match: { ispublished: true }
    });

    pipeline.push(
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
    );

    pipeline.push({
        $sort: {
            [sortby]: sorttype === "asc" ? 1 : -1
        }
    });

    const vedioaggregate = vedio.aggregate(pipeline);

    const options = {
        page: parseInt(page, 10),
        limit: parseInt(limit, 10)
    };

    const vedios = await vedio.aggregatePaginate(vedioaggregate, options);

    return res.status(200).json(
        new apiresponse(200, vedios, "vedios fetched sucessfully")
    );
});

const publishvedio = asynchandler(async (req, res) => {
    const { title, description } = req.body;

    if ([title, description].some((field) => !field || field.trim() === "")) {
        throw new apierror(400, "title and description are required");
    }

    const vediolocalpath = req.files?.vediofile?.[0]?.path;
    const thumbnaillocalpath = req.files?.thambnail?.[0]?.path;

    if (!vediolocalpath) {
        throw new apierror(400, "vedio file is required");
    }
    if (!thumbnaillocalpath) {
        throw new apierror(400, "thumbnail is required");
    }

    const vediofile = await cloudupload(vediolocalpath);
    const thambnail = await cloudupload(thumbnaillocalpath);

    if (!vediofile?.url) {
        throw new apierror(500, "vedio upload failed");
    }
    if (!thambnail?.url) {
        throw new apierror(500, "thumbnail upload failed");
    }

    const createdvedio = await vedio.create({
        title,
        description,
        duration: vediofile.duration || 0,
        vediofile: vediofile.url,
        thambnail: thambnail.url,
        owner: req.user?._id,
        ispublished: true
    });

    if (!createdvedio) {
        throw new apierror(500, "something went wrong while uploading vedio");
    }

    return res.status(201).json(
        new apiresponse(201, createdvedio, "vedio published sucessfully")
    );
});

const getvediobyid = asynchandler(async (req, res) => {
    const { vedioid } = req.params;

    if (!isValidObjectId(vedioid)) {
        throw new apierror(400, "invalid vedio id");
    }

    await vedio.findByIdAndUpdate(vedioid, {
        $inc: { views: 1 }
    });

    if (req.user?._id) {
        await User.findByIdAndUpdate(req.user._id, {
            $addToSet: { watchhistory: vedioid }
        });
    }

    const vediodetails = await vedio.aggregate([
        {
            $match: {
                _id: new mongoose.Types.ObjectId(vedioid)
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
            $lookup: {
                from: "users",
                localField: "owner",
                foreignField: "_id",
                as: "owner",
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
                likescount: { $size: "$likes" },
                owner: { $first: "$owner" },
                isliked: {
                    $cond: {
                        if: { $in: [req.user?._id, "$likes.likedby"] },
                        then: true,
                        else: false
                    }
                }
            }
        },
        {
            $project: {
                likes: 0
            }
        }
    ]);

    if (!vediodetails?.length) {
        throw new apierror(404, "vedio not found");
    }

    return res.status(200).json(
        new apiresponse(200, vediodetails, "vedio fetched sucessfully")
    );
});

const updatevedio = asynchandler(async (req, res) => {
    const { vedioid } = req.params;
    const { title, description } = req.body;

    if (!isValidObjectId(vedioid)) {
        throw new apierror(400, "invalid vedio id");
    }

    const existvedio = await vedio.findById(vedioid);
    if (!existvedio) {
        throw new apierror(404, "vedio not found");
    }

    if (existvedio.owner.toString() !== req.user?._id.toString()) {
        throw new apierror(403, "unauthorized user");
    }

    const updatedata = {};
    if (title?.trim()) updatedata.title = title;
    if (description?.trim()) updatedata.description = description;

    const thumbnaillocalpath = req.file?.path;
    if (thumbnaillocalpath) {
        const thumbnail = await cloudupload(thumbnaillocalpath);
        if (!thumbnail?.url) {
            throw new apierror(500, "thumbnail upload failed");
        }
        updatedata.thambnail = thumbnail.url;
    }

    const updatedvedio = await vedio.findByIdAndUpdate(
        vedioid,
        { $set: updatedata },
        { new: true }
    );

    return res.status(200).json(
        new apiresponse(200, updatedvedio, "vedio updated sucessfully")
    );
});

const deletevedio = asynchandler(async (req, res) => {
    const { vedioid } = req.params;

    if (!isValidObjectId(vedioid)) {
        throw new apierror(400, "invalid vedio id");
    }

    const existvedio = await vedio.findById(vedioid);
    if (!existvedio) {
        throw new apierror(404, "vedio not found");
    }

    if (existvedio.owner.toString() !== req.user?._id.toString()) {
        throw new apierror(403, "unauthorized user");
    }

    await vedio.findByIdAndDelete(vedioid);

    return res.status(200).json(
        new apiresponse(200, {}, "vedio deleted sucessfully")
    );
});

const togglepublish = asynchandler(async (req, res) => {
    const { vedioid } = req.params;

    if (!isValidObjectId(vedioid)) {
        throw new apierror(400, "invalid vedio id");
    }

    const existvedio = await vedio.findById(vedioid);
    if (!existvedio) {
        throw new apierror(404, "vedio not found");
    }

    if (existvedio.owner.toString() !== req.user?._id.toString()) {
        throw new apierror(403, "unauthorized user");
    }

    existvedio.ispublished = !existvedio.ispublished;
    await existvedio.save({ validateBeforeSave: false });

    return res.status(200).json(
        new apiresponse(200, existvedio, "publish status toggled sucessfully")
    );
});

export {
    getallvedios,
    publishvedio,
    getvediobyid,
    updatevedio,
    deletevedio,
    togglepublish
};
