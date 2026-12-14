const express = require("express");
const {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
  getDashboardStats,
  getCategories,
} = require("../controllers/taskController");
const { protect } = require("../middleware/auth");

const router = express.Router();

// All routes protected
router.use(protect);

router.get("/stats/dashboard", getDashboardStats);
router.get("/categories", getCategories);
router.get("/", getTasks);
router.get("/:id", getTask);
router.post("/", createTask);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);

module.exports = router;