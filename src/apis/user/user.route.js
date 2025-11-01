const express = require('express');
const UserController = require('./user.controller');
const authMiddleware = require('../../common/utils/authMiddleware');
const adminOnly = require('../../common/utils/adminOnly');

class AuthRoutes {

    constructor() {
        this.router = express.Router();
    }

    initializeRoutes() {
        this.router.post('/', UserController.registerUser);

        this.router.post('/login', UserController.loginUser);

        this.router.get('/', authMiddleware, adminOnly, (req, res) => {
            res.status(200).json({ message: "User route is working" });
        });
    }

    getRoutes() {
        this.initializeRoutes();
        return this.router;
    }
}

module.exports = new AuthRoutes().getRoutes();