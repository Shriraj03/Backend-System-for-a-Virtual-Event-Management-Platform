const request = require('supertest');
const app = require('../index');
const mongoose = require('mongoose');
const usersModel = require('../models/usersModel');

beforeAll(async () => {
    await mongoose.connect(process.env.MONGO_URI_TEST, {
        useNewUrlParser: true,
        useUnifiedTopology: true
    });
});

afterAll(async () => {
    await mongoose.connection.dropDatabase();
    await mongoose.connection.close();
});

describe("User Routes", () => {
    const userData = { name: "Test User", email: "testuser@example.com", password: "password123", role: "admin" };

    test("POST /users/register -> should register a new user", async () => {
        const res = await request(app)
            .post('/users/register')
            .send(userData);
        expect(res.statusCode).toBe(200);
        expect(res.body.user.email).toBe(userData.email);
    });

    test("POST /users/register -> should fail for existing email", async () => {
        const res = await request(app)
            .post('/users/register')
            .send(userData);
        expect(res.statusCode).toBe(400);
        expect(res.body.message).toBe("Email already registered");
    });

    test("POST /users/login -> should login with correct credentials", async () => {
        const res = await request(app)
            .post('/users/login')
            .send({ email: userData.email, password: userData.password });
        expect(res.statusCode).toBe(200);
        expect(res.body.token).toBeDefined();
    });

    test("POST /users/login -> should fail with wrong password", async () => {
        const res = await request(app)
            .post('/users/login')
            .send({ email: userData.email, password: "wrongpassword" });
        expect(res.statusCode).toBe(401);
        expect(res.body.error).toBe("Invalid password");
    });

    test("POST /users/login -> should fail with non-existing email", async () => {
        const res = await request(app)
            .post('/users/login')
            .send({ email: "nonexist@example.com", password: "password123" });
        expect(res.statusCode).toBe(401);
        expect(res.body.error).toBe("Invalid email");
    });
});
