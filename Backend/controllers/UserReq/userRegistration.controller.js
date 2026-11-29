const bcrypt = require("bcrypt");
const UserModel = require("../../models/user.model");

const userRegistration = async (req, res) => {
  const { username, email, password, phone, ZIP } = req.body;

  try {
    const existingUser = await UserModel.findOne({ email });

    if (existingUser) {
      return res.status(409).send({ message: "An account with this email already exists." });
    }

    if (!password) {
      return res.status(400).send({ message: "Password is required." });
    }

    // Awaited so a failed save returns an error instead of crashing the server
    const hash = await bcrypt.hash(password, 10);

    const newUser = new UserModel({
      username,
      email,
      password: hash,
      phone,
      ZIP,
    });

    await newUser.save();

    // Never send the password hash back to the browser
    const { password: _hash, ...safeUser } = newUser.toObject();

    res.status(201).send({
      message: `Congratulations ${username} you are registered`,
      "User": safeUser,
    });
  } catch (error) {
    // Log the real error for debugging; don't show driver internals to the user
    console.error("Registration failed:", error.message);
    res
      .status(500)
      .send({ message: "We couldn't create your account right now. Please try again." });
  }
};

module.exports = userRegistration;
