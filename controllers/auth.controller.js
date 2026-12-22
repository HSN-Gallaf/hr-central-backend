const bcrypt = require("bcrypt");
const User = require("../models/User");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");

async function signUp(req, res) {
  try {
    const { username, password, role, isActive } = req.body;

    // Validation
    if (!username || !password)
      return res
        .status(400)
        .json({ message: "Username and password are required." });
    if (password.length < 6)
      return res
        .status(400)
        .json({ message: "Password must be more than 6 characters" });

    const user = await User.create({
      username,
      hashedPassword: await bcrypt.hash(password, 12),
      // role: role,
      isActive: true,
    });

    const { _id, createdAt, updatedAt } = user;

    res
      .status(201)
      .json({ username: user.username, _id, createdAt, updatedAt });
  } catch (err) {
    console.log(err);
    if (err.name === "ValidationError") {
      return res.status(400).json({
        message: err.message,
      });
    }
    if (err.code === 11000) {
      return res.status(409).json({
        message: "Username already exists",
      });
    }

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
}

async function signIn(req, res) {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        message: "Username and password are required.",
      });
    }
    const user = await User.findOne({
      username: username.toLowerCase().trim(),
    });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    if (!user.isActive)
      return res.status(403).json({ message: "Account not activated yet" });

    if (user.isDeleted)
      return res.status(403).json({
        message:
          "You are not allowed to access the system. Contact the company",
      });

    const isPasswordCorrect = await bcrypt.compare(
      password,
      user.hashedPassword,
    );
    if (!isPasswordCorrect) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    // Construct the payload
    const payload = { username: user.username, _id: user._id, role: user.role };

    const accessToken = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "8h",
    });
    return res.status(200).json({
      accessToken,
      user: {
        _id: user._id,
        username: user.username,
        role: user.role,
      },
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
}

async function verifyUser(req, res) {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        message: "User not found.",
      });
    }

    return res.status(200).json({
      _id: user._id,
      username: user.username,
      role: user.role,
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
}

const resetPassword = async (req, res) => {
  try {
    const { token, password, confirmPassword } = req.body;

    // Validation
    if (!password || !token || !confirmPassword)
      return res.status(400).json({
        message: "Token, password, and confirm password are required.",
      });

    if (password.length < 6)
      return res
        .status(400)
        .json({ message: "Password must be more than 6 characters" });

    if (password !== confirmPassword)
      return res
        .status(400)
        .json({ message: "Password and confirm password does not match" });

    const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

    const foundUser = await User.findOne({
      hashedToken: hashedToken,
      passwordResetExpires: { $gt: Date.now() },
    });

    if (!foundUser)
      return res
        .status(404)
        .json({ message: "Reset link is invalid or has expired." });

    if (foundUser.isActive)
      return res
        .status(403)
        .json({ message: "You are not allowed to reset your password" });

    const updatedUser = await User.findByIdAndUpdate(
      foundUser._id,
      {
        hashedPassword: await bcrypt.hash(password, 12),
        isActive: true,
        $unset: {
          hashedToken: "",
          passwordResetExpires: "",
        },
      },
      { returnDocument: "after", runValidators: true },
    );

    const { _id, updatedAt } = updatedUser;

    res.status(200).json({
      username: updatedUser.username,
      id: _id,
      updatedAt: updatedAt,
    });
  } catch (err) {
    console.log(err);
    if (err.name === "ValidationError") {
      return res.status(400).json({
        message: err.message,
      });
    }

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const deleteUser = async (req, res) => {
  try {
    const foundUser = await User.findById(req.params.userId);

    if (!foundUser)
      return (res.status(404), json({ message: "User not found" }));

    const updatedUser = await User.findByIdAndUpdate(foundUser._id, {
      isDeleted: true,
    });

    return res.status(200).json(updatedUser);
  } catch (err) {
    console.log(err);
    if (err.name === "ValidationError") {
      return res.status(400).json({
        message: err.message,
      });
    }

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const restoreUser = async (req, res) => {
  try {
    const foundUser = await User.findById(req.params.userId);

    if (!foundUser)
      return (res.status(404), json({ message: "User not found" }));

    const updatedUser = await User.findByIdAndUpdate(foundUser._id, {
      isDeleted: false,
    });

    return res.status(200).json(updatedUser);
  } catch (err) {
    console.log(err);
    if (err.name === "ValidationError") {
      return res.status(400).json({
        message: err.message,
      });
    }

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const foundUsers = await User.find({
      role: { $in: ["manager", "hr"] },
    });

    return res.status(200).json(foundUsers);
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};
module.exports = {
  signUp,
  signIn,
  verifyUser,
  resetPassword,
  deleteUser,
  restoreUser,
  getAllUsers,
};
