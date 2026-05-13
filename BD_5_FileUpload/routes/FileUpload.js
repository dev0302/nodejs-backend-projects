const express = require("express");
const { localFileUpload, imageUpload, videoUpload, imageSizeReducer } = require("../controllers/fileUpload");
const router = express.Router();

router.post("/localfileupload",localFileUpload);
router.post("/imageupload",imageUpload);
router.post("/videoupload",videoUpload);
router.post("/imageupload/reducesize",imageSizeReducer);

// export
module.exports = router;