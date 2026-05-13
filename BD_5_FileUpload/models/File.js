require("dotenv").config();
const mongoose = require("mongoose");
const nodemailer = require("nodemailer");

mongoose
const fileSchema = new mongoose.Schema({
    name:{
        type:String
    },
    imageUrl:{
        type:String
    },
    tags:{
        type:String
    },
    email:{
        type:String
    }
});

// nodemailer -------------------------------------------------------
// post middleware
// npm install nodemailer
fileSchema.post("save", async function(doc) {
    // fileSchema.post("save", callback)
    // "save" → is the event name — here, it means: “after a document is .save()-ed to the database”.
    try {
        console.log("DOC: ",doc);

        // transporter
        let transporter = nodemailer.createTransport({
            host:process.env.MAIL_HOST,
            auth:{
                user:process.env.MAIL_USER,
                pass:process.env.MAIL_PASS
            }
        });

        // send email
        const mailOptions = await transporter.sendMail({
            from:"Dev (NodeMailer)",
            to:doc.email,
            subject:"Node Mailer Testing-1",
            html: `<h2>Node Mailer Testing</h2> <p>File Uploaded. View it here: <a href="${doc.imageUrl}">${doc.imageUrl}</a></p>`

        });

    } catch (error) {
        console.error(error);
        
    };
} );

// --------------------------------------------------------


module.exports = mongoose.model("File",fileSchema);