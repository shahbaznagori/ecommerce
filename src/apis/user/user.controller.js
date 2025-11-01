const userService = require('./auth.service');

class AuthController {
    async registerUser(req, res, next) {
        try {
            const { name, email, password ,role , retypePassword } = req.body;
            if(password !== retypePassword) {
                return res.status(400).json({
                    message: 'Passwords do not match',
                    success: false,
                    status: 400,
                });
            }

            const newUser = await userService.register(name , email , password , role );
            if(!newUser) {
                return res.status(500).json({
                    message: 'User registration failed',
                    success: false,
                    status: 500,

                })
            }
            return res.status(201).json({
                message: 'User registered successfully',
                success: true,
                status: 201,
                data: newUser
            })
        } catch (error) {
            next(error);
        }
    }


async  loginUser(req, res, next) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required",
                success: false,
                status: 400,
            });
        }

        const loggedInUser = await userService.login(email, password);

        if (!loggedInUser) {
            return res.status(401).json({
                message: "Failed to login user",
                success: false,
                status: 401,
            });
        }

        return res.status(200).json({
            message: "User logged in successfully",
            success: true,
            status: 200,
            data: loggedInUser,
        });
    } catch (error) {
        next(error);
    }
}
}


module.exports = new AuthController();