const express = require("express");
const router = express.Router();
const db = require("../config/db");
// ================= DELETE USER =================
router.delete("/users/:id", (req, res) => {
  const { id } = req.params;

  console.log("Deleting user with ID:", id);

  if (!id) {
    return res.status(400).json({ error: "ID is required" });
  }

  const sql = "DELETE FROM users WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ error: "Delete failed" });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json({ message: "User deleted successfully ✅" });
  });
}); 


 

module.exports = router;