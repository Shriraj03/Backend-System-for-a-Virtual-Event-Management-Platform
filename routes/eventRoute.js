const { GetEvents, GetEventById, CreateEvents, UpdateEvent, DeleteEvent, GetParticipants } = require("../controllers/eventController");
const express = require("express");
const router = express.Router();

const validateJWT = require("../middleware/authorizationMiddleware");

// 👇 adminOnly ko pehle define karo
const adminOnly = (req, res, next) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ message: "Access denied. Admins only." });
    }
    next();
};

// Ab routes define karo
router.get("/", validateJWT, adminOnly, GetEvents);
router.get("/:id", validateJWT, adminOnly, GetEventById);
router.post("", validateJWT, adminOnly, CreateEvents);
router.put("/:id", validateJWT, adminOnly, UpdateEvent);
router.delete("/:id", validateJWT, adminOnly, DeleteEvent);
//router.get("/:id/participants", validateJWT, adminOnly, GetParticipants);

module.exports = router;
