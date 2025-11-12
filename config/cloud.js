import {v2 as cloudinary} from "cloudinary";
import dotenv from "dotenv"

dotenv.config()

cloudinary.config({  //cloud server la backend sobat connect karto
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET_KEY
})
export default cloudinary // if we want to access only one thing from file then use default