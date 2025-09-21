
require('dotenv').config(); // Load .env first
const express = require('express');
const mongoose = require('mongoose');

const app = express();

// ====== Config ======
const PORT = process.env.PORT || 3000;
//const MONGO_URI = process.env.MONGO_URI;
const MONGO_URI = process.env.NODE_ENV === 'test' ? process.env.MONGO_URI_TEST : process.env.MONGO_URI;


// ====== Middleware ======
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ====== Health check ======
app.get('/', (req, res) => {
    res.send('Backend is running!');
});

// ====== Routes ======
const usersRouter = require('./routes/usersRoute');
const eventRouter = require('./routes/eventRoute');
const registrationRouter = require('./routes/registrationRoute');

// Use routes
app.use('/users', usersRouter);
app.use('/events', eventRouter);
app.use('/registration', registrationRouter);

// ====== MongoDB connection and start server ======

if (process.env.NODE_ENV !== 'test') {
mongoose.connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
})
.catch((err) => {
    console.error('MongoDB connection error:', err);
});
}

// ====== Export app (optional if needed elsewhere) ======
module.exports = app;