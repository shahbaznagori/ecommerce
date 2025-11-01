const bcrypt = require("bcryptjs");

const User =  require("./user.model.js");
const generateToken = require("../../common/utils/generateToken.js");

class AuthService {
    async register(name, email, password, role) {
        try {
            const existingUser = await User.findOne({ email: email });
            if (existingUser) {
                throw new Error('User already exists');
            }
             
            const hashedPassword = await bcrypt.hash(password, 10);
            const token = generateToken(email, role);

            const newUser = new User({
                name,
                email,
                password: hashedPassword,
                role
            });
  const savedUser = await newUser.save();

    const userObject = savedUser.toObject();

    delete userObject.password;
    return {
        user: userObject,
        token
    };
        } catch (error) {
            throw error;
        }
    }

    async login(email, password) {
    try {
      const user = await User.findOne({ email });
      if (!user) {
        throw new Error("Invalid email or password");
      }

      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        throw new Error("Invalid email or password");
      }

      const token = generateToken(user.email, user.role);

       const userObject = user.toObject();

    delete userObject.password;
      return {
        user: userObject,
        token,
      };
    } catch (error) {
      throw error;
    }

}
}

module.exports = new AuthService();