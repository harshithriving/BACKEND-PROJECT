import { v2 as cloudinary } from 'cloudinary'
import fs from "fs"


cloudinary.config({ 
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});


const upload_file = async (path)=>{
  try {
    if (path){
      //check if file exists and then upload.


      const response =  await cloudinary.v2.uploader
      .upload(path,{
        resource_type: "auto", 
        public_id: "path",
        overwrite: true, 
        })


      //file upload successful message.
      console.log("file upload sucessful" , response.url);
      fs.unlinkSync(path);
      return response;
      
      }

 
  } catch (error) {
    //wrong path
    //file upload failed : remove file from server
    fs.unlinkSync(path)
    return(null)
    
  }


}

export {upload_file}




