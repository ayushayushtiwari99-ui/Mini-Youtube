import mongoose, { Schema } from 'mongoose'

const subscriberschema = new Schema(
{
     subscriber: {
        type: Schema.Types.ObjectId,
        ref: "User"
     },

     channel: {
        type: Schema.Types.ObjectId,
        ref: "User"
     }
},{
    timestamps: true
})

export const subscriber = mongoose.model("subscriber",subscriberschema);