const crypto = require("crypto");
const User = require("../models/User");
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const checkEmail = async () => {
  try {
    await transporter.verify();
    console.log("Server is ready to take our messages");
  } catch (err) {
    console.error("Verification failed:", err);
  }
};

const sendResetLink = async (user) => {
  try {
    const rawToken = crypto.randomBytes(32).toString("hex");
    // console.log(rawToken);
    const hashedToken = crypto
      .createHash("sha256")
      .update(rawToken)
      .digest("hex");
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

    const updatedUser = await User.findByIdAndUpdate(
      user._id,
      {
        hashedToken: hashedToken,
        passwordResetExpires: expiresAt,
      },
      {
        returnDocument: true,
        runValidators: true,
      },
    );

    const resetUrl = `${process.env.CLIENT_URL}/set-password?token=${rawToken}`;

    const info = await transporter.sendMail({
      from: `"HR Team" <${process.env.SMTP_USER}>`,
      to: user.username,
      subject: "Set up your employee account password",
      text: `Hi,\n\nYour employee account has been created. Set your password using this link (expires in 24 hours):\n${resetUrl}`,
      html: `
      <p>Hi,</p>
      <p>Your employee account has been created. Click below to set your password (valid for 24 hours):</p>
      <p><a href="${resetUrl}">Set Your Password</a></p>
    `,
    });

    console.log("Message sent: %s", info.messageId);

    return updatedUser;
  } catch (err) {
    console.error("Error while sending mail:", err);
    throw err;
  }
};

module.exports = { checkEmail, sendResetLink };
