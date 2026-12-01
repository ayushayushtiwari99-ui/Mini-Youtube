import { app }from './app.js'
import connectdb from './db/db.js'
import dotenv from 'dotenv'

dotenv.config();

connectdb()
.then( () => {
        app.listen(process.env.PORT,() => {
           console.log("server is running fine");  
        })
    })
.catch( (error) => {
           console.log(error);
           process.exit(1)
     })