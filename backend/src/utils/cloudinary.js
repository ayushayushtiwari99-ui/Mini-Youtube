import { v2 } from 'cloudinary'
import fs from 'fs'



const cloudupload = async(localFilePath) => {
    try{
        if(!localFilePath) return null;

        v2.config({ 
           cloud_name: process.env.CLOUDINERY_CLOUD_NAME, 
           api_key: process.env.CLOUDINERY_API_KEY, 
           api_secret: process.env.CLOUDINERY_API_SECRET
        });
        // upload
        const response = await v2.uploader.upload(localFilePath,{ resource_type: "auto" })
        //sucess
        console.log("file uplode sucessfully",response.url);
        fs.unlinkSync(localFilePath)
        return response;
        
    }catch(error){
        fs.unlinkSync(localFilePath)
        console.log("CLOUDINARY ERROR:", error.message)
        return null;
    }
}

export { cloudupload };