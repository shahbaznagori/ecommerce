const jwt = require('jsonwebtoken');

function generateToken(email, role) {
    console.log("Generating token for:", email, role);
    const jwtSecretKey = process.env.JWT_SECRET_KEY || 'your_jwt_secret_key';
    const data = {
        time: Date(),
        email,
        role
    };
    return jwt.sign(data, jwtSecretKey);
}

module.exports = generateToken;
