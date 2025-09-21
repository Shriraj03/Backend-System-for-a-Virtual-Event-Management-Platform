const {RegisterForEvent,CancelRegistration,myEvents} = require("../controllers/RegistrationController");
const express = require("express");
const router = express.Router();

const validateJWT = require("../middleware/authorizationMiddleware");


router.post("/events/:id/register",validateJWT,RegisterForEvent);
router.delete("/events/:id/register",validateJWT,CancelRegistration);
router.get("/myevents",validateJWT,myEvents  );

module.exports = router;
