const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3000;
const bookingsFile = path.join(__dirname, "data", "bookings.json");

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const movies = [
  { id: 1, title: "The Space Adventure", genre: "Sci-Fi • Adventure", duration: "2h 10m", rating: "U/A", price: 180, poster: "🚀", color: "space" },
  { id: 2, title: "Mystery of the Night", genre: "Mystery • Thriller", duration: "1h 55m", rating: "U/A", price: 160, poster: "🌙", color: "mystery" },
  { id: 3, title: "Laugh Out Loud", genre: "Comedy • Family", duration: "2h 05m", rating: "U", price: 150, poster: "😂", color: "comedy" },
  { id: 4, title: "Kingdom of Dreams", genre: "Fantasy • Drama", duration: "2h 20m", rating: "U/A", price: 200, poster: "👑", color: "fantasy" }
];
const timings = ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"];

function readBookings() {
  try { return JSON.parse(fs.readFileSync(bookingsFile, "utf8")); }
  catch { return []; }
}
function saveBookings(bookings) {
  fs.mkdirSync(path.dirname(bookingsFile), { recursive: true });
  fs.writeFileSync(bookingsFile, JSON.stringify(bookings, null, 2));
}

app.get("/api/movies", (req, res) => res.json({ movies, timings }));

app.get("/api/booked-seats", (req, res) => {
  const { movieId, showTime } = req.query;
  const booked = readBookings()
    .filter(b => String(b.movieId) === String(movieId) && b.showTime === showTime)
    .flatMap(b => b.seats);
  res.json({ bookedSeats: booked });
});

app.post("/api/bookings", (req, res) => {
  const { name, phone, movieId, showTime, seats } = req.body;
  if (!name || !phone || !movieId || !showTime || !Array.isArray(seats) || seats.length === 0) {
    return res.status(400).json({ message: "Please enter details and select at least one seat." });
  }
  if (!/^[0-9]{10}$/.test(phone)) {
    return res.status(400).json({ message: "Enter a valid 10-digit mobile number." });
  }
  const movie = movies.find(m => m.id === Number(movieId));
  if (!movie || !timings.includes(showTime)) {
    return res.status(400).json({ message: "Please select a valid movie and show." });
  }

  const bookings = readBookings();
  const alreadyBooked = bookings
    .filter(b => b.movieId === movie.id && b.showTime === showTime)
    .flatMap(b => b.seats);
  if (seats.some(seat => alreadyBooked.includes(seat))) {
    return res.status(409).json({ message: "One or more seats were just booked. Please select different seats." });
  }

  const booking = {
    bookingId: "MTB" + Date.now().toString().slice(-8),
    name: name.trim(),
    phone,
    movieId: movie.id,
    movieTitle: movie.title,
    showTime,
    seats,
    total: seats.length * movie.price,
    bookedAt: new Date().toISOString()
  };
  bookings.push(booking);
  saveBookings(bookings);
  res.status(201).json({ message: "Booking confirmed!", booking });
});

app.get("*", (req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));
app.listen(PORT, () => console.log(`Movie Ticket Booking System running at http://localhost:${PORT}`));
