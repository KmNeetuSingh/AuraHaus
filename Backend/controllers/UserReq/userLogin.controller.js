require("dotenv").config();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const UserModel = require("../../models/user.model");

const userLogin = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await UserModel.findOne({ email });

    if (!user) {
      return res.status(401).send({ message: `Wrong Email, Register first` });
    }
    const match = await bcrypt.compare(password || "", user.password);

    // A wrong password used to get no reply at all, so the request hung
    if (!match) {
      return res.status(401).send({ message: "Wrong password, please try again" });
    }

    const token = jwt.sign(
      {
        username: user.username,
        email: user.email,
        phone: user.phone,
        userID: user._id,
      },
      process.env.JWT_SECRET
    );

    // Never send the password hash back to the browser
    const { password: _hash, ...safeUser } = user.toObject();

    res.status(200).send({ message: "Login successful", "token": token, user: safeUser });
  } catch (error) {
    // Log the real error for debugging; don't show driver internals to the user
    console.error("Login failed:", error.message);
    res.status(500).send({ message: "We couldn't sign you in right now. Please try again." });
  }
};

module.exports = userLogin;
