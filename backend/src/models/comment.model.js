import mongoose, {Schema} from 'mongoose'
import mongooseAggregatePaginate from 'mongoose-aggregate-paginate-v2';

const commentschema = new Schema ({
        content:{
            type: String,
            required: true
        },
        commentedby:{
            type: Schema.Types.ObjectId,
            ref: "User"
        },
        vedio:{
            type: Schema.Types.ObjectId,
            ref: "vedio"
        }
},{
    timestamps: true
})

commentschema.plugin(mongooseAggregatePaginate)

export const comment = mongoose.model("comment",commentschema)