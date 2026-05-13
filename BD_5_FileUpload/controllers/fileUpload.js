const mongoose= require("mongoose");
const cloudinary = require("cloudinary").v2;
const File = require("../models/File");

// image upload
exports.localFileUpload = async(req,res) => {
    try {
        // 1.fetch the file from req
        // -> first check whether they exists

        // check for file uploaded or not
        // if no file is uploaded
        if (!req.files) {
            return res.status(400).json({
                success: false,
                message: "No files were uploaded. 'req.files' is undefined.",
            });
        }

        // if file is uploaded, but name is wrong.
        if (!req.files.file) {
            return res.status(400).json({
                success: false,
                message: "No file uploaded under the 'file' field name. Expected field: 'file'.",
            });
        }

        // req -> The incoming HTTP request object.
        // req.files ->	A custom property added by express-fileupload middleware. It contains all uploaded files. 
        // req.files.file -> Accessing a file named "file" — as sent in the form field

        // req.files is populated by express-fileupload middleware.

        // now fetch files

        const file = req.files.file;
        console.log("FILE RECEIVED : ", file);


        // 2. path to which store the file in server
        let path = __dirname + "/files/" + Date.now() + `.${file.name.split(".").pop()}`;
        console.log("PATH: ", path);
        

        // 3. move file

        // This file object contains metadata and the uploaded file in memory (temporarily stored in RAM or a temp folder). But it’s not yet saved anywhere on your server.

        // .mv() moves/saves the uploaded file from memory to a specified location on your server (local filesystem).

        // file.mv(destinationPath, callbackFunction)
        file.mv(path, (err) => {
            if (err) {
                console.error("File move failed:", err);
                return res.status(500).json({
                    success: false,
                    message: "File upload failed., error while storing the given path.",
                });
            }

            // Only send this after file is successfully saved.
            return res.status(200).json({
                success: true,
                message: "File uploaded successfully.",
                filePath: path
            });
        });
        

    } catch (error) {
        return res.json({
            success:false,
            message:"Error in localFileUpload."
        });
    };
};




// image upload-----------------------------------------------------

function isFileTypeSupported(supportedTypes,fileType) {
    return supportedTypes.includes(fileType);
};


async function uploadFileToCloudinary(file, folder, quality){
    // file: the uploaded file object (coming from req.files.file)
    // folder: the Cloudinary folder where the file should be stored
    // quality: first check if theres parameter for quality coming?, if yes then include in option using: -->

    const options = {
        folder, //folder:folder i.e. folder:DevFileUpload_1
        public_id: file.name.split(".")[0], //This will save the file with the same name (excluding extension) as in your original upload.
        resource_type:"auto"
    };

    // -->
    if (quality) {
        options.quality = quality;
    };

    return await cloudinary.uploader.upload(file.tempFilePath,options);

    // tempFilePath -> Provided by express-fileupload when you enable useTempFiles: true, It gives a local path to the uploaded file stored in a temporary folder.

    // options -> Contains metadata for the upload like folder, public_id, etc.
};

exports.imageUpload = async(req,res) => {
    try {

        // -> first check whether they exists

        // check for file uploaded or not
        // if no file is uploaded
        if (!req.files) {
            return res.status(400).json({
                success: false,
                message: "No files were uploaded. 'files' is undefined.",
            });
        };

        // if file is uploaded, but name is wrong.
        if (!req.files.imagefile) {
            return res.status(400).json({
                success: false,
                message: "No file uploaded under the 'imagefile' field name. Expected field: 'imagefile'.",
            });
        };

        if (!req.body.name || !req.body.tags || !req.body.email) {
            return res.status(400).json({
                success: false,
                message: "Name or tags or email!! Something is missing in request body.",
            });
        }

        // 1. fetch data from req
        const {name, tags, email} = req.body;

        // 2. fetch file from req
        const file = req.files.imagefile;

        // 3. validation (file types supported)
        const supportedTypes = ["jpg", "png", "jpeg"];
        const fileType = file.name.split(".").pop().toLowerCase();


        // if no . is there
        if (!file.name.includes(".")) {
            return res.status(400).json({
                success: false,
                message: "Invalid file name. File must have an extension.",
            });
        };

        // if there, then check whether filetype is in supported type or not.
        // if not, return
        if (!isFileTypeSupported(supportedTypes,fileType)) {
            return res.status(400).json({
                success: false,
                message: `.${fileType} files are not supported. Allowed types: ${supportedTypes.join(", ")}`
            });
        };

        // if it is supported
        // 1. upload to cloudinary
        const response = await uploadFileToCloudinary(file, "DevFileUpload_1");
        console.log("Response of fileuploaded: ",response);
        

        // 2. save data to db
        try {
            const filedata = await File.create({
            name,
            tags,
            email,
            imageUrl:response.secure_url
        });
        } catch (err) {
            return res.status(400).json({
                success:false,
                message:"Error while saving to database",
                error:err.message
            });
        };



        return res.status(200).json({
            success: true,
            message: "Image File Uploaded Successfully.",
        });


    } catch (error) {
        return res.status(400).json({
            success: false,
            message: "Something went wrong while uplaoding image file.",
        });
    };

};



// --VIDEO HANDLER------------------------------------------------

exports.videoUpload = async(req,res) => {
    try {
        // check for req
        if(!req.body.name || !req.body.email || !req.body.tags){
            return res.status(400).json({
                success:false,
                message:"Either name, email or tags is missing in request body"
            });
        };

        // check for file
        if(!req.files.videofile){
            return res.status(400).json({
                success:false,
                message:"Either VideoFile is missing in request body OR file name is not correct."
            });
        };

        // fetch data
        const {name, email, tags} = req.body;

        // fetch file
        const file = req.files.videofile;

        // validation of file-->

        // -> Validation-1 [dot]
        if(!file.name.includes(".")){
            return res.status(400).json({
                success:false,
                message:"File name doesnt include (.)."
            });
        };

        // -> Validation-2 [filetype]
        supportedTypes = ["mp4"]
        fileType = file.name.split(".").pop().toLowerCase();

        // if not valid
        if (!isFileTypeSupported(supportedTypes,fileType)) {
            return res.status(400).json({
                success:false,
                message:`.${fileType}file types are not supported.`
            });
        };

        // -> Validation-3 [file size]
        if (file.size > 50 * 1024 * 1024 ) { //50 MB
            return res.status(400).json({
                success:false,
                message: `File size limit is 50 MB, your file size is ${(file.size / (1024 * 1024)).toFixed(2)} MB.`
            });
        }

        // if valid -->

        // upload to cloud
        const response = await uploadFileToCloudinary(file,"FileUpload_2");
        console.log(response);

        // upload to database
        try {
            const filedata = File.create({
                name,
                email,
                tags,
                imageUrl:response.secure_url
            });
        } catch (err) {
            return res.status(400).json({
                success:false,
                message:"Error while uploading to the database.",
                error:err.message
            });
        };

        // now since file has been uploaded successfully
        return res.status(200).json({
            success:true,
            message:"File uploaded successfully."
        });

    } catch (err) {
        return res.status(400).json({
            success:false,
            message:"Error while uploading video file.",
            error:err.message
        });
    }
};


// --IMAGE SIZE REDUCER------------------------------------------------
exports.imageSizeReducer = async(req,res) => {
    try {
         
        // check for req
        if(!req.body.name || !req.body.email || !req.body.tags){
            return res.status(400).json({
                success:false,
                message:"Either name, email or tags is missing in request body"
            });
        };
        
        // check for file
        if(!req.files || !req.files.imagefile){
            return res.status(400).json({
                success:false,
                message:"Either VideoFile is missing in request body OR file name is not correct."
            });
        };


        // fetch data
        const {name, email, tags} = req.body;

        // fetch file
        const file = req.files.imagefile;

        // validation of file-->

        // -> Validation-1 [dot]
        if(!file.name.includes(".")){
            return res.status(400).json({
                success:false,
                message:"File name doesnt include (.)."
            });
        };

        // -> Validation-2 [filetype]
        supportedTypes = ["jpg", "png", "jpeg"];
        fileType = file.name.split(".").pop().toLowerCase();

        // if not valid
        if (!isFileTypeSupported(supportedTypes,fileType)) {
            return res.status(400).json({
                success:false,
                message:`.${fileType}file types are not supported.`
            });
        };

        // if valid -->

       
        

        // upload to cloud, //this time adding size also in paramater
        const response = await uploadFileToCloudinary(file,"FileUpload_2",90);
        console.log(response);

        // upload to database
        try {
            const filedata = File.create({
                name,
                email,
                tags,
                imageUrl:response.secure_url
            });
        } catch (err) {
            return res.status(400).json({
                success:false,
                message:"Error while uploading to the database.",
                error:err.message
            });
        };

        // now since file has been uploaded successfully
        return res.status(200).json({
            success:true,
            message:"File uploaded successfully."
        });

    } catch (err) {
        return res.status(400).json({
            success:false,
            message:"Error while uploading image reduce file.",
            error:err.message
        });
    };
};