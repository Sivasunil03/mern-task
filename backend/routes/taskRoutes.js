import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getTaskStats,
} from "../controllers/taskController.js";

const router = express.Router();

// All task endpoints require authentication
router.use(authMiddleware);

// GET /api/tasks/stats
// Get task counts grouped by status
router.get("/stats", getTaskStats);

// POST /api/tasks
// Create a new task
router.post("/", createTask);

// GET /api/tasks
// Get all tasks with search, filters, sorting and pagination
router.get("/", getTasks);

// GET /api/tasks/:id
// Get a single task
router.get("/:id", getTaskById);

// PATCH /api/tasks/:id
// Update an existing task
router.patch("/:id", updateTask);

// DELETE /api/tasks/:id
// Delete a task
router.delete("/:id", deleteTask);

export default router;
