const jwt = require("jsonwebtoken");
const User = require("../../apis/user/user.model");

async function verifyToken(token) {
  try {
    const jwtSecretKey = process.env.JWT_SECRET_KEY || "your_jwt_secret_key";

    if (!token) {
      throw new Error("Token is required");
    }

    const decoded = jwt.verify(token, jwtSecretKey);

    const { email } = decoded;

    if (!email) {
      throw new Error("Invalid token payload");
    }

    console.log("THISSJKDFJKJ", email);
    const user = await User.findOne({ email });
    console.log("USER FOUND IN VERIFY TOKEN:", user);

    if (!user) {
      return false; 
    }

    return user;
  } catch (error) {
    return false;
  }
}

module.exports = { verifyToken };
