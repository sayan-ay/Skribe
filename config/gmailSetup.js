const nodemailer=require('nodemailer');

module.exports.transporter=nodemailer.createTransport({
    service: "gmail",
    auth:
        {
            user:process.env.GMAIL,
            pass:process.env.GMAIL_APP_PASSWORD
        }
});