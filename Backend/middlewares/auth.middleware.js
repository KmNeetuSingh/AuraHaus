const jwt = require("jsonwebtoken");
require("dotenv").config();

const userAuth = async (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).send({ message: "Please sign in to continue." });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.body.userID = decoded.userID;

    next();
  } catch (error) {
    // A bad or expired token is an auth problem, not a server error,
    // so the frontend can tell the user to sign in again.
    res.status(401).send({ message: "Your session has expired. Please sign in again." });
  }
};

module.exports = userAuth;
