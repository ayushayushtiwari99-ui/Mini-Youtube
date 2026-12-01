import mongoose, { Schema, Types } from "mongoose";
import mongooseAggregatepaginate from 'mongoose-aggregate-paginate-v2'

const vedioschema = new Schema ({
     vediofile: {
        type: String,
        required: true
     },
     thambnail: {
        type: String,
        required: true
     },
     title: {
        type: String,
        required: true
     },
     description: {
        type: String,
        required: true
     },
     duration: {
        type: Number,
        required: true
     },
     views: {
        type: Number,
        default: 0
     },
     ispublished: {
        type: Boolean,
        default: true
     },
     owner: {
        type: Schema.Types.ObjectId,
        ref: "User"
     }
},{
        timestamps: true
     }
)

vedioschema.plugin(mongooseAggregatepaginate)

export const vedio = mongoose.model("vedio",vedioschema)