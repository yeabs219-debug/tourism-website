const express = require('express')
const router =  express.Router();
router.get("/", async (req, res) => {
  const result = await db.query("SELECT * FROM trips");
  res.json(result.rows);
});
module.exports = router