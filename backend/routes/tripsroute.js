const express = require('express')
const router =  express.Router();
const db = require('../config/Db')
router.get("/", async (req, res) => {
   try {
    const result = await db.query("SELECT * FROM trips");
    res.json(result.rows);
  } catch (err) {
    console.error("TRIPS ERROR:", err);
    res.status(500).json({ error: err.message });
  }
});
module.exports = router