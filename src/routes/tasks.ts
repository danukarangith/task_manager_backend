import express from "express";
import { Task } from "../models/Task";
const router = express.Router();

router.get("/", async (_, res) => {
  const tasks = await Task.findAll();
  res.json(tasks);
});

router.post("/", async (req, res) => {
  try {
    const task = await Task.create(req.body);
    res.status(201).json(task);
  } catch (error) {
    res.status(400).json({ error: "Invalid data" });
  }
});

router.put("/:id", async (req, res) => {
  const task = await Task.findByPk(req.params.id);
  if (!task) return res.status(404).json({ error: "Task not found" });
  await task.update(req.body);
  res.json(task);
});

router.delete("/:id", async (req, res) => {
  const task = await Task.findByPk(req.params.id);
  if (!task) return res.status(404).json({ error: "Task not found" });
  await task.destroy();
  res.sendStatus(204);
});

export default router;
