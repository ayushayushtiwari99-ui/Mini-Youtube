import express, {urlencoded} from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';

const app = express()

app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true
}));
app.use(express.json({limit: "16kb"}))
app.use(express.urlencoded({extended: true}))
app.use(express.static("public"))
app.use(cookieParser())

// router import 

import router from './routes/user.route.js';
import vedioRouter from './routes/vedio.route.js';
import likeRouter from './routes/like.route.js';
import commentRouter from './routes/comment.route.js';
import subscriberRouter from './routes/subscriber.route.js';
import dashboardRouter from './routes/dashboard.route.js';

app.use("/api/v1/users",router)
app.use("/api/v1/vedios", vedioRouter)
app.use("/api/v1/likes", likeRouter)
app.use("/api/v1/comments", commentRouter)
app.use("/api/v1/subscriptions", subscriberRouter)
app.use("/api/v1/dashboard", dashboardRouter)

app.get("/data", (req,res) => {
     res.json({
        name: "ayush",
        age: 32
     })
})



export {app}