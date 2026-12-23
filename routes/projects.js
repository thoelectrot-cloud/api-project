const express = require('express');
const { z } = require('zod');
const prisma = require('../prisma');
const { validate, checkId } = require('../middlewares/validate');

const router = express.Router();
router.param('id', checkId);

const schema = z.object({
  name: z.string().trim().min(1),
  done: z.boolean().optional(),
  userId: z.number().int().positive().max(2147483647),
});

// Get all
router.get('/', async (req, res, next) => {
  try {
    const projects = await prisma.project.findMany({ orderBy: { id: 'asc' } });
    res.status(200).json(projects);
  } catch (err) {
    next(err);
  }
});

// Get one
router.get('/:id', async (req, res, next) => {
  try {
    const project = await prisma.project.findUnique({ where: { id: Number(req.params.id) } });
    if (!project) return res.status(404).json({ error: 'Not found' });
    res.status(200).json(project);
  } catch (err) {
    next(err);
  }
});

// Create
router.post('/', validate(schema), async (req, res, next) => {
  try {
    const project = await prisma.project.create({ data: req.body });
    res.status(201).json(project);
  } catch (err) {
    next(err);
  }
});

// Update (partial: all fields are optional)
router.patch('/:id', validate(schema.partial()), async (req, res, next) => {
  try {
    const project = await prisma.project.update({ where: { id: Number(req.params.id) }, data: req.body });
    res.status(200).json(project);
  } catch (err) {
    next(err);
  }
});

// Delete
router.delete('/:id', async (req, res, next) => {
  try {
    await prisma.project.delete({ where: { id: Number(req.params.id) } });
    res.status(200).json({ message: 'Deleted' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
