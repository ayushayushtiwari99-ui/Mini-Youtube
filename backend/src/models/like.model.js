import mongoose, { Schema } from 'mongoose'

const likeschema = new Schema ({
         vedio:{
            type: Schema.Types.ObjectId,
            ref: "vedio"
         },
         likedby:{
            type: Schema.Types.ObjectId,
            ref: "User"
         }
},{
    timestamps: true
})

export const like = mongoose.model("like",likeschema)