const express = require('express');
const app = express();
const PORT = 5000;

app.use(express.json());

// In-memory booking storage
let bookings = [];

// GET all bookings
app.get('/api/bookings', (req, res) => {
    res.json(bookings);
});

// GET single booking
app.get('/api/bookings/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const booking = bookings.find(b => b.id === id);

    if (!booking) {
        return res.status(404).json({ message: "Booking not found" });
    }

    res.json(booking);
});

// CREATE booking
app.post('/api/bookings', (req, res) => {
    const { customerName, service, date, amount } = req.body;

    if (!customerName || !service) {
        return res.status(400).json({ message: "Customer name and service are required" });
    }

    const newBooking = {
        id: Date.now(),
        customerName,
        service,
        date,
        amount
    };

    bookings.push(newBooking);
    res.status(201).json(newBooking);
});

// UPDATE booking
app.put('/api/bookings/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const booking = bookings.find(b => b.id === id);

    if (!booking) {
        return res.status(404).json({ message: "Booking not found" });
    }

    booking.customerName = req.body.customerName || booking.customerName;
    booking.service = req.body.service || booking.service;
    booking.date = req.body.date || booking.date;
    booking.amount = req.body.amount || booking.amount;

    res.json(booking);
});

// DELETE booking
app.delete('/api/bookings/:id', (req, res) => {
    const id = parseInt(req.params.id);
    bookings = bookings.filter(b => b.id !== id);

    res.json({ message: "Booking deleted successfully" });
});

app.listen(PORT, () => {
    console.log(`Booking API running at http://localhost:${PORT}`);
});
