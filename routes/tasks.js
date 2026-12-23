const express = require('express');
const { z } = require('zod');
const prisma = require('../prisma');
const { validate, checkId } = require('../middlewares/validate');

const router = express.Router();
router.param('id', checkId);
router.param('tagId', checkId);

const schema = z.object({
  title: z.string().trim().min(1),
  done: z.boolean().optional(),
  projectId: z.number().int().positive().max(2147483647),
});

// Get all
router.get('/', async (req, res, next) => {
  try {
    // Example: /tasks?done=true&sort=title&page=1
    const where = {};
    if (req.query.done === 'true') where.done = true;
    if (req.query.done === 'false') where.done = false;

    const orderBy = req.query.sort === 'title' ? { title: 'asc' } : { id: 'asc' };
    const page = Math.min(Math.max(parseInt(req.query.page) || 1, 1), 100000);

    const tasks = await prisma.task.findMany({ where, orderBy, skip: (page - 1) * 10, take: 10 });
    res.status(200).json(tasks);
  } catch (err) {
    next(err);
  }
});

// Get one
router.get('/:id', async (req, res, next) => {
  try {
    const task = await prisma.task.findUnique({ where: { id: Number(req.params.id) }, include: { tags: { include: { tag: true } } } });
    if (!task) return res.status(404).json({ error: 'Not found' });
    res.status(200).json(task);
  } catch (err) {
    next(err);
  }
});

// Create
router.post('/', validate(schema), async (req, res, next) => {
  try {
    const task = await prisma.task.create({ data: req.body });
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
});

// Update (partial: all fields are optional)
router.patch('/:id', validate(schema.partial()), async (req, res, next) => {
  try {
    const task = await prisma.task.update({ where: { id: Number(req.params.id) }, data: req.body });
    res.status(200).json(task);
  } catch (err) {
    next(err);
  }
});

// Delete
router.delete('/:id', async (req, res, next) => {
  try {
    await prisma.task.delete({ where: { id: Number(req.params.id) } });
    res.status(200).json({ message: 'Deleted' });
  } catch (err) {
    next(err);
  }
});

// Add a tag to a task
router.post('/:id/tags/:tagId', async (req, res, next) => {
  try {
    const link = await prisma.taskTag.create({
      data: { taskId: Number(req.params.id), tagId: Number(req.params.tagId) },
    });
    res.status(201).json(link);
  } catch (err) {
    next(err);
  }
});

// Remove a tag from a task
router.delete('/:id/tags/:tagId', async (req, res, next) => {
  try {
    const taskId = Number(req.params.id);
    const tagId = Number(req.params.tagId);
    await prisma.taskTag.delete({ where: { taskId_tagId: { taskId, tagId } } });
    res.status(200).json({ message: 'Tag removed' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
