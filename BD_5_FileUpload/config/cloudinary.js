const cloudinary = require("cloudinary");
// This line imports the Cloudinary Node.js SDK.
// npm i cloudinary 
// npm i express-fileupload
// You need this to access Cloudinary’s features like uploading images, deleting them, transforming media, etc.
// To know more about cloudinary setup refer to Cloudinary_Notes.txt file

require("dotenv").config();

const cloudinaryConnect = () => {
    try {
        // config cloudinary to connect
        cloudinary.config({
            cloud_name:process.env.CLOUD_NAME,
            api_key:process.env.API_KEY,
            api_secret:process.env.API_SECRET
        });

    } catch (err) {
        console.log(err);
    };
};

module.exports = cloudinaryConnect;