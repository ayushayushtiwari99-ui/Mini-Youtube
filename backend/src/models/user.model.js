import mongoose, { Schema } from 'mongoose'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'

const userschema = new Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        index: true,
        trim: true
     },
     email: {
        type: String,
        required: true,
        unique: true,
        trim: true
     },
     fullname: {
        type: String,
        required: true,
        index: true,
        trim: true
     },
     avatar: {
        type: String,
        required: true,
     },
     cover: {
        type: String,
     },
     watchhistory: [{
        type: Schema.Types.ObjectId,
        ref: "vedio"
     }],
     password: {
        type: String,
        required: true,
     },
     refreshtoken: {
        type: String
     }     
},{
    timestamps: true
})

userschema.pre("save", async function(){

    if(!this.isModified("password")) return;

     this.password = await bcrypt.hash(this.password,10)
})

userschema.methods.isPasswordCorrect = async function(password){
    return await bcrypt.compare(password,this.password)
}

userschema.methods.generateAccessToken = function(){
    return jwt.sign(
        {
         _id : this._id,
         email: this.email,
         username: this.username,
         fullname: this.fullname
        },
        process.env.ACCESS_TOKEN_SECRET,
        {
            expiresIn: process.env.ACCESS_TOKEN_EXPIRY
        }
    )
}
userschema.methods.generateRefreshToken = function(){
    return jwt.sign(
        {
         _id : this._id,
         email: this.email,
         username: this.username,
         fullname: this.fullname
        },
        process.env.REFRESH_TOKEN_SECRET,
        {
            expiresIn: process.env.REFRESH_TOKEN_EXPIRY
        }
    )
}

export const User = mongoose.model("User",userschema)