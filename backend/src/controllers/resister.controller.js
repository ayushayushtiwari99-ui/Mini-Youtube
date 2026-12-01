import { asynchandler } from "../utils/asynchandler.js";
import { apierror } from "../utils/apierror.js"
import { User } from "../models/user.model.js"
import { cloudupload } from "../utils/cloudinary.js";
import { apiresponse } from "../utils/apiresponse.js";
import jwt from 'jsonwebtoken';
import mongoose from "mongoose";

const generateaccessrefreshtoken = async(userID) => {
    try{
        const user = await User.findById(userID)
        const accesstoken = user.generateAccessToken()
        const refreshtoken = user.generateRefreshToken()

        user.refreshtoken = refreshtoken
        await user.save({validateBeforeSave: false})

        return {accesstoken,refreshtoken}
    }catch(error){
        throw new apierror(500,"something went wrong")
    }
}

const resisterUser = asynchandler( async(req,res) => {

            // 1 get user detail

            const {username,fullname,email,password} = req.body
            console.log(email);
            
            // 2 valid user

            if(
               [fullname, email, username, password]
               .some((field) => !field || field.trim() === "")
              ){
                  throw new apierror(400, "please fill form carefully")
               }

            // 3 exist or not 
            
            const exist = await User.findOne({
                $or: [{username},{email}]
            })

            if(exist){
                throw new apierror(409,"user already exist")
            }

            // 4 get file & avatar
            console.log("FILES:", req.files);
            console.log("BODY:", req.body);
            const avatarlocalpath = req.files?.avatar?.[0]?.path;
            const coverimglocalpath = req.files?.coverimg?.[0]?.path;

            if(!avatarlocalpath){
              throw new apierror(400,"avatar is required")
            }

            // 5 uplode on cloudeniry

            const  avatar = await cloudupload(avatarlocalpath)
            const coverimg= await cloudupload(coverimglocalpath)

            // 6 check for sucess

            if(!avatar){
                throw new apierror(400,"avatar is required")
            }

            // 7 create user object

            const Userobj = await User.create({
                fullname,
                avatar: avatar.url,
                email,
                password,
                username,
                cover: coverimg?.url || ""
            })

            // 8 encrypt password
           
            const createduser = await User.findById(Userobj._id).select(
                "-password -refreshtoken"
            )

             // 9 checkn for user creation

            if(!createduser){
                throw new apierror(500,"something went wrong while resestring ?")
            }

            // 10 response
        
            return res.status(201).json(
                new apiresponse(200,createduser,"user created sucessfully")
            )
})

const loginuser = asynchandler( async(req,res) => {
    //take input by user

    const {email,password} = req.body
    console.log(email)

    //validate input

    if(
        [email,password]
        .some((field) => !field || field.trim() === "")
    ){
        throw new apierror(400, "please fill form carefully")
    }

    //exist or not 

    const exist = await User.findOne({
                $or: [{email}]
            })

    // if not exist

    if(!exist){
        throw new apierror(404,"user not exist")
    }

    //password check

    const validpassword = await exist.isPasswordCorrect(password)
    if(!validpassword){
        throw new apierror(401,"invalid password")
    }
    
    //access and refresh token

    const {accesstoken,refreshtoken} = await generateaccessrefreshtoken(exist._id)

    const loggedinuser = await User.findById(exist._id).select(
        "-password -refreshtoken"
    )

    const options = {
        httpOnly: true,
        secure: true
    }

    return res.status(200)
    .cookie("accesstoken",accesstoken, options)
    .cookie("refreshtoken",refreshtoken, options)
    .json(
        new apiresponse(200,{
            user: loggedinuser,accesstoken,refreshtoken,
        },"user logedin sucessfully"
    )
    )

    // if exist then login 

    

    // get response
})

const logoutuser = asynchandler( async(req,res) => {
    await User.findByIdAndUpdate(req.user._id,{
        $set: {
            refreshtoken: undefined
        }
    },{
        new: true
    })

    const options = {
        httpOnly: true,
        secure: true
    }

    return res
    .status(200)
    .clearCookie("accesstoken" , options)
    .clearCookie("refreshtoken" , options)
    .json(
        new apiresponse(200,{},"user logged out")
    )
})

const refreshaccesstoken = asynchandler( async(req,res) => {
    try {
        const incomingrefreshtoken = req.cookies.refreshtoken || req.body?.refreshtoken
    
        if(!incomingrefreshtoken){
            throw new apierror(401,"unauthorize user access token")
        }
    
        const decodedtoken = jwt.verify(incomingrefreshtoken,process.env.REFRESH_TOKEN_SECRET)
    
        const user = await User.findById(decodedtoken?._id)
    
        if(!user){
            throw new apierror(401,"user not exist")
        }
    
        if(incomingrefreshtoken !== user.refreshtoken){
            throw new apierror(401,"token expaired")
        }
    
        const options = {
            httpOnly: true,
            secure: true
        }
    
        const {accesstoken,refreshtoken} = await generateaccessrefreshtoken(user._id)
    
        return res.status(200)
        .cookie("accesstoken", accesstoken ,options)
        .cookie("refreshtoken", refreshtoken , options)
        .json(
                new apiresponse(
                200,
                {accesstoken,refreshtoken},
                "refreshed"
                )
        )
    } catch (error) {
        throw new apierror(401,error.message)
    }
})

const changecurrentpassword = asynchandler( async(req,res) => {
    const {oldpassword,newpassword} = req.body

    const user = await User.findById(req.user?.id)

    if(!newpassword){
        throw new apierror(400,"password is required")
    }

    const isPasswordCorrect = await user.isPasswordCorrect(oldpassword)

    if(!isPasswordCorrect){
        throw new apierror(400,"wrong password")
    }

    user.password = newpassword
    await user.save({validateBeforeSave: false})

    return res.status(200)
    .json(
        new apiresponse(200,{},"password updated sucessfully")
    )

})

const getcurrentuser = asynchandler( async(req,res) => {
    return res.status(200)
    .json(
        new apiresponse(200,req.user,"getting current user sucessfully")
    )
})

const updateaccount = asynchandler( async(req,res) => {
    
    const {fullname,email} = req.body

    if(!email || !fullname){
        throw new apierror(400,"can not update user")
    }

    const user = await User.findByIdAndUpdate(
        req.user?.id,
        {$set: {
            fullname,
            email: email
        }},
        {new: true}
    ).select("-password")

    return res.status(200)
    .json(
        new apiresponse(200,user,"updated sucessfully")
    )
})

const updateuseravatar = asynchandler( async(req,res) => {
    const avatarlocalpath = req.file?.path

    if(!avatarlocalpath){
        throw new apierror(400,"avatar local path not found")
    }

    const avatar = await cloudupload(avatarlocalpath)

    if(!avatar?.url){
        throw new apierror(400,"avatar could not update on cloudenery")
    }

    const user = await User.findByIdAndUpdate(
        req.user?.id,
        {
            $set: {
                avatar: avatar.url
            }
        },{new: true}
    ).select("-password")

    return res.status(200)
    .json(
        new apiresponse(200,user,"avatar updated sucessfully")
    )
})

const updateusercover = asynchandler( async(req,res) => {
    const coverlocalpath = req.file?.path

    if(!coverlocalpath){
        throw new apierror(400,"cover local path not found")
    }

    const cover = await cloudupload(coverlocalpath)

    if(!cover?.url){
        throw new apierror(400,"cover could not update on cloudenery")
    }

    const user = await User.findByIdAndUpdate(
        req.user?.id,
        {
            $set: {
                cover: cover.url
            }
        },{new: true}
    ).select("-password")

    return res.status(200)
    .json(
        new apiresponse(200,user,"cover updated sucessfully")
    )
})

const getuserchannel = asynchandler( async(req,res) => {
      
    const { username } = req.params

    if(!username?.trim()){
        throw new apierror(400,"channel not find")
    }

    const channel = await User.aggregate([
        {
            $match: {
                 username: username
            }
        },
        {
            $lookup: {
                from: "subscribers",
                localField: "_id",
                foreignField: "channel",
                as: "subscribers"
            }
        },
        {
            $lookup: {
                from: "subscribers",
                localField: "_id",
                foreignField: "subscriber",
                as: "subscribedTo"
            }
        },
        {
            $addFields: {
                subscribercount: {
                    $size: "$subscribers"
                },
                subscribedcount: {
                    $size: "$subscribedTo"
                },
                issubscribed: {
                    $cond: {
                        if: {$in: [req.user?._id,"$subscribers.subscriber"]},
                        then: true,
                        else: false
                    }
                }
            }
        },
        {
            $project: {
                fullname: 1,
                username: 1,
                subscribercount: 1,
                subscribedcount: 1,
                issubscribed: 1,
                avatar: 1,
                cover: 1,
                email: 1,
            }
        }
    ])

    if(!channel?.length){
        throw new apierror(400,"channel does not exist")
    }

    return res.status(200)
    .json(
        new apiresponse(200,channel[0],"subscriber fatched sucessfully")
    )
})

const getwatchhistory = asynchandler( async(req,res) => {

    const user = await User.aggregate([
        {
            $match: {
                _id: new mongoose.Types.ObjectId(req.user._id)
            }
        },
        {
            $lookup: {
                from: "vedios",
                localField: "watchhistory",
                foreignField: "_id",
                as: "watchhistory",
                pipeline: [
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
                                        avatar: 1,
                                    }
                                }
                            ]
                        }
                    },
                    {
                        $addFields: {owner: {
                            $first: "$owner"
                        }}
                    }
                ]
            }
        }
    ])

    return res.status(200)
    .json(
        new apiresponse(200,user[0]?.watchhistory || [],"user history get sucessfully")
    )
})

export {
        resisterUser,
        loginuser,
        logoutuser,
        refreshaccesstoken,
        changecurrentpassword,
        getcurrentuser,
        updateaccount,
        updateuseravatar,
        updateusercover,
        getuserchannel,
        getwatchhistory,
       };