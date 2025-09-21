const request = require('supertest');
const app = require('../index');
const mongoose = require('mongoose');
const usersModel = require('../models/usersModel');
const Event = require('../models/eventModel');
const jwt = require('jsonwebtoken');

let token;
let eventId;

beforeAll(async () => {
    await mongoose.connect(process.env.MONGO_URI_TEST, {
        useNewUrlParser: true,
        useUnifiedTopology: true
    });

    // create user
    const user = await usersModel.create({ name: "Test User", email: "user@example.com", password: "password123", role: "user" });
    token = jwt.sign({ email: user.email, role: user.role }, process.env.JWT_SECRET);

    // create event
    const event = await Event.create({ date: "2025-10-01", time: "10:00", description: "Test Event", participant: [] });
    eventId = event._id;
});

afterAll(async () => {
    await mongoose.connection.dropDatabase();
    await mongoose.connection.close();
});

describe("Registration Routes", () => {
    test("POST /registration/events/:id/register -> register for event", async () => {
        const res = await request(app)
            .post(`/registration/events/${eventId}/register`)
            .set("Authorization", `Bearer ${token}`)
            .send({ email: "user@example.com" });
        expect(res.statusCode).toBe(200);
    });

    test("DELETE /registration/events/:id/register -> cancel registration", async () => {
        const res = await request(app)
            .delete(`/registration/events/${eventId}/register`)
            .set("Authorization", `Bearer ${token}`)
            .send({ email: "user@example.com" });
        expect(res.statusCode).toBe(200);
    });
});
