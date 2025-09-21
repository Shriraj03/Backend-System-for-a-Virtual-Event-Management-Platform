const eventmodel = require('../models/eventModel');
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const nodemailer = require('nodemailer');




//register for event

const RegisterForEvent = async (req, res) => {
    try {
        const eventId = req.params.id;
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({ message: "Email is required" });
        }

        const event = await eventmodel.findById(eventId);
        if (!event) {
            return res.status(404).json({ message: "Event not found" });
        }

        if (event.participant.includes(email)) {
            return res.status(400).json({ message: "User already registered for this event" });
        }

        event.participant.push(email);
        await event.save();

        // ✅ Send confirmation email
        const transporter = nodemailer.createTransport({
            host: 'smtp.ethereal.email',
            port: 587,
            auth: {
                user: 'myrna.bradtke26@ethereal.email',
                pass: '3QZap13UPFgKUg7km4'
            }
        });

        const mailOptions = {
            from: 'noreply@eventapp.com',
            to: email,
            subject: 'Event Registration',
            text: `You have successfully registered for ${event.description}`
        };

        transporter.sendMail(mailOptions, (error, info) => {
            if (error) console.log('Error:', error);
            else console.log('Email sent:', info.response);
        });

        return res.status(200).json({ message: "User registered for event successfully" });
    } catch (err) {
        return res.status(500).json({ message: "Server error", error: err.message });
    }
};
//cancel registration


const CancelRegistration = async (req, res) => {
    try {
        const eventId = req.params.id;   // 🔥 req.id → wrong, use req.params.id
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({ message: "Email is required" });
        }

        const event = await eventmodel.findById(eventId);
        if (!event) {
            return res.status(404).json({ message: "Event not found" });
        }

        if (!event.participant.includes(email)) {
            return res.status(400).json({ message: "User not registered for this event" });
        }

        event.participant = event.participant.filter(
            (participantEmail) => participantEmail !== email
        );

        await event.save();

        return res.status(200).json({ message: "User registration cancelled successfully" });
    } catch (err) {
        return res.status(500).json({ message: "Server error", error: err.message });
    }
};

//managge events

const myEvents = async (req, res) => {
    try {
        const userEmail = req.user.email; // 🔥 safer to check email from JWT payload

        const events = await eventmodel.find({ participant: userEmail });

        if (!events || events.length === 0) {
            return res.status(404).json({ message: "No events found for this user" });
        }

        return res.status(200).json({ myEvents: events });
    } catch (err) {
        console.log(`Internal server error: ${err}`);
        return res.status(500).json({ message: "Server error", error: err.message });
    }
};



module.exports = { RegisterForEvent, CancelRegistration, myEvents };