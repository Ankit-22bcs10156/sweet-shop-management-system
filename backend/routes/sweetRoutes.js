const express = require("express");
const Sweet = require("../models/Sweet");
const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

/**
 * ADD sweet (ADMIN ONLY)
 * POST /api/sweets
 */
router.post("/", protect, adminOnly, async (req, res) => {
  try {
    const sweet = await Sweet.create(req.body);
    res.status(201).json(sweet);
  } catch (err) {
    res.status(500).json({ message: "Error adding sweet" });
  }
});

/**
 * GET all sweets
 * GET /api/sweets
 */
router.get("/", protect, async (req, res) => {
  const sweets = await Sweet.find();
  res.json(sweets);
});

/**
 * SEARCH sweets
 * GET /api/sweets/search
 */
router.get("/search", protect, async (req, res) => {
  const { name, category } = req.query;
  const query = {};
  if (name) query.name = new RegExp(name, "i");
  if (category) query.category = category;

  const sweets = await Sweet.find(query);
  res.json(sweets);
});

/**
 * PURCHASE sweet
 * POST /api/sweets/:id/purchase
 */
router.post("/:id/purchase", protect, async (req, res) => {
  const sweet = await Sweet.findById(req.params.id);

  if (!sweet || sweet.quantity <= 0) {
    return res.status(400).json({ message: "Out of stock" });
  }

  sweet.quantity -= 1;
  await sweet.save();

  res.json({ message: "Purchased", sweet });
});

/**
 * RESTOCK sweet (ADMIN ONLY)
 * POST /api/sweets/:id/restock
 */
router.post("/:id/restock", protect, adminOnly, async (req, res) => {
  const sweet = await Sweet.findById(req.params.id);
  sweet.quantity += req.body.quantity || 1;
  await sweet.save();

  res.json({ message: "Restocked", sweet });
});

/**
 * DELETE sweet (ADMIN ONLY)
 * DELETE /api/sweets/:id
 */
router.delete("/:id", protect, adminOnly, async (req, res) => {
  await Sweet.findByIdAndDelete(req.params.id);
  res.json({ message: "Sweet deleted" });
});

module.exports = router;
