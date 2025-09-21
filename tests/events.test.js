const request = require('supertest');
const app = require('../index');
const mongoose = require('mongoose');
const Event = require('../models/eventModel');
const usersModel = require('../models/usersModel');
const jwt = require('jsonwebtoken');

let adminToken;
let eventId;

beforeAll(async () => {
    await mongoose.connect(process.env.MONGO_URI_TEST, {
        useNewUrlParser: true,
        useUnifiedTopology: true
    });

    // create admin user
    const admin = await usersModel.create({ name: "Admin", email: "admin@example.com", password: "password123", role: "admin" });
    adminToken = jwt.sign({ email: admin.email, role: admin.role }, process.env.JWT_SECRET);
});

afterAll(async () => {
    await mongoose.connection.dropDatabase();
    await mongoose.connection.close();
});

describe("Event Routes", () => {
    test("POST /events -> should create a new event", async () => {
        const res = await request(app)
            .post('/events')
            .set("Authorization", `Bearer ${adminToken}`)
            .send({ date: "2025-10-01", time: "10:00", description: "Test Event" });
        expect(res.statusCode).toBe(200);
        eventId = res.body.event._id;
    });

    test("GET /events -> should get all events", async () => {
        const res = await request(app)
            .get('/events')
            .set("Authorization", `Bearer ${adminToken}`);
        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body.events)).toBe(true);
    });

    test("GET /events/:id -> should get event by ID", async () => {
        const res = await request(app)
            .get(`/events/${eventId}`)
            .set("Authorization", `Bearer ${adminToken}`);
        expect(res.statusCode).toBe(200);
        expect(res.body.event._id).toBe(eventId);
    });

    test("PUT /events/:id -> should update event", async () => {
        const res = await request(app)
            .put(`/events/${eventId}`)
            .set("Authorization", `Bearer ${adminToken}`)
            .send({ date: "2025-11-01", time: "12:00", description: "Updated Event" });
        expect(res.statusCode).toBe(200);
    });

    test("DELETE /events/:id -> should delete event", async () => {
        const res = await request(app)
            .delete(`/events/${eventId}`)
            .set("Authorization", `Bearer ${adminToken}`);
        expect(res.statusCode).toBe(200);
    });
});
