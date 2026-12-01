import mongoose, { isValidObjectId } from "mongoose";
import { comment } from "../models/comment.model.js";
import { apierror } from "../utils/apierror.js";
import { apiresponse } from "../utils/apiresponse.js";
import { asynchandler } from "../utils/asynchandler.js";

const getvediocomments = asynchandler(async (req, res) => {
    const { vedioid } = req.params;
    const { page = 1, limit = 10 } = req.query;

    if (!isValidObjectId(vedioid)) {
        throw new apierror(400, "invalid vedio id");
    }

    const commentaggregate = comment.aggregate([
        {
            $match: {
                vedio: new mongoose.Types.ObjectId(vedioid)
            }
        },
        {
            $lookup: {
                from: "users",
                localField: "commentedby",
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
        },
        {
            $sort: {
                createdAt: -1
            }
        }
    ]);

    const options = {
        page: parseInt(page, 10),
        limit: parseInt(limit, 10)
    };

    const comments = await comment.aggregatePaginate(commentaggregate, options);

    return res.status(200).json(
        new apiresponse(200, comments, "comments fetched sucessfully")
    );
});

const addcomment = asynchandler(async (req, res) => {
    const { vedioid } = req.params;
    const { content } = req.body;

    if (!isValidObjectId(vedioid)) {
        throw new apierror(400, "invalid vedio id");
    }

    if (!content || content.trim() === "") {
        throw new apierror(400, "comment content is required");
    }

    const newcomment = await comment.create({
        content,
        vedio: vedioid,
        commentedby: req.user?._id
    });

    if (!newcomment) {
        throw new apierror(500, "something went wrong while adding comment");
    }

    return res.status(201).json(
        new apiresponse(201, newcomment, "comment added sucessfully")
    );
});

const updatecomment = asynchandler(async (req, res) => {
    const { commentid } = req.params;
    const { content } = req.body;

    if (!isValidObjectId(commentid)) {
        throw new apierror(400, "invalid comment id");
    }

    if (!content || content.trim() === "") {
        throw new apierror(400, "comment content is required");
    }

    const existcomment = await comment.findById(commentid);
    if (!existcomment) {
        throw new apierror(404, "comment not found");
    }

    if (existcomment.commentedby.toString() !== req.user?._id.toString()) {
        throw new apierror(403, "unauthorized user");
    }

    const updatedcomment = await comment.findByIdAndUpdate(
        commentid,
        {
            $set: {
                content
            }
        },
        { new: true }
    );

    return res.status(200).json(
        new apiresponse(200, updatedcomment, "comment updated sucessfully")
    );
});

const deletecomment = asynchandler(async (req, res) => {
    const { commentid } = req.params;

    if (!isValidObjectId(commentid)) {
        throw new apierror(400, "invalid comment id");
    }

    const existcomment = await comment.findById(commentid);
    if (!existcomment) {
        throw new apierror(404, "comment not found");
    }

    if (existcomment.commentedby.toString() !== req.user?._id.toString()) {
        throw new apierror(403, "unauthorized user");
    }

    await comment.findByIdAndDelete(commentid);

    return res.status(200).json(
        new apiresponse(200, {}, "comment deleted sucessfully")
    );
});

export {
    getvediocomments,
    addcomment,
    updatecomment,
    deletecomment
};
