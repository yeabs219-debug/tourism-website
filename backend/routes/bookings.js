const express = require("express");
const router = express.Router();
const db = require("../config/Db");
const authenticateToken = require("../middleware/authmiddleware");


router.post("/", authenticateToken, async (req, res) => {
  const userId = req.user.id;
  const { trip_id, booking_date } = req.body;

  try {
    const result = await db.query(
      "INSERT INTO bookings (user_id, trip_id, booking_date) VALUES ($1, $2, $3) RETURNING *",
      [userId, trip_id, booking_date]
    );

    res.json(result.rows[0]);
  } catch (err) {
    if (!trip_id || !booking_date) {
  return res.status(400).json({ error: "Missing data" });
    }else{return res.status(403).json({ error: "Please login first to book a trip" }) }
      console.error("BOOKING ERROR:", err);

    res.status(500).json({ error: err.message });
  }
});

router.get("/", authenticateToken, async (req, res) => {
  const userId = req.user.id;

  const result = await db.query(
    `SELECT b.*, t.title, t.location
     FROM bookings b
     JOIN trips t ON b.trip_id = t.id
     WHERE b.user_id = $1`,
    [userId]
  );

  res.json(result.rows);
});
module.exports = router;