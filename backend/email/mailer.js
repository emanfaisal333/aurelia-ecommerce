const nodemailer = require('nodemailer');
const orderEmailTemplate = require('./orderEmailTemplate');

const transporter = nodemailer.createTransport({
  service: 'gmail', 
  auth: {
    user: '221400020@gift.edu.pk',     
    pass: 'axzm fhre frfz vzvz'         
  }
});

const emailSender = async ({to, subject, html}) => {
  try {
    const mailOptions = {
      from: '"Aurelia Store" <221400020@gift.edu.pk>',
      to,
      subject,
      html,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log(' Email sent:', info.messageId);
    return info;
  } catch (error) {
    console.error(' Error sending email:', error);
    throw error;
  }
};

module.exports = { emailSender };
