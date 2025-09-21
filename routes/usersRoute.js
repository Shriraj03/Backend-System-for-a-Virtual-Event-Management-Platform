const {register, login} = require("../controllers/usersController");
const express = require("express");
const router = express.Router();

const validateJWT = require("../middleware/authorizationMiddleware");

router.post("/register", register);
router.post("/login", login);

module.exports = router;