const express = require("express");
const Task = require("../models/Task");

const router = express.Router();

/**
 * @swagger
 * /api/v1/tasks:
 *   get:
 *     summary: Get all tasks
 *     responses:
 *       200:
 *         description: List of all tasks
 */
router.get("/", async (req,res)=>{
  const tasks = await Task.find();
  res.json(tasks);
});

/**
 * @swagger
 * /api/v1/tasks:
 *   post:
 *     summary: Create a new task
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 example: My First Task
 *               description:
 *                 type: string
 *                 example: Task description
 *     responses:
 *       200:
 *         description: Task created successfully
 */
router.post("/", async (req,res)=>{
  const task = new Task(req.body);
  await task.save();
  res.json(task);
});

/**
 * @swagger
 * /api/v1/tasks/{id}:
 *   put:
 *     summary: Update a task
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Task updated
 */
router.put("/:id", async (req,res)=>{
  const task = await Task.findByIdAndUpdate(req.params.id,req.body,{new:true});
  res.json(task);
});

/**
 * @swagger
 * /api/v1/tasks/{id}:
 *   delete:
 *     summary: Delete a task
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Task deleted
 */
router.delete("/:id", async (req,res)=>{
  await Task.findByIdAndDelete(req.params.id);
  res.json({message:"Deleted"});
});

module.exports = router;