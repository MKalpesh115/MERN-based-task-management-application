const express = require('express');
const {
  getTasks,
  getTask,
  createTask,
  updateTask,
  updateStatus,
  deleteTask
} = require('../controllers/taskController');
const { param, body, query } = require('express-validator');
const validate = require('../middleware/validate');

const router = express.Router();

router.get('/', [
  query('page').optional().isInt({ min: 1 }).withMessage('page must be a positive integer'),
  query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('limit must be between 1 and 100'),
  query('search').optional().isString(),
  query('status').optional().isIn(['PENDING', 'IN_PROGRESS', 'COMPLETED']),
  query('priority').optional().isIn(['LOW', 'MEDIUM', 'HIGH']),
  query('sort').optional().isIn(['createdAt', '-createdAt', 'dueDate', '-dueDate']),
  validate
], getTasks);

router.get('/:id', [
  param('id').isMongoId().withMessage('Invalid Task ID'),
  validate
], getTask);

router.post('/', [
  body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 100 }).withMessage('Title cannot exceed 100 characters'),
  body('description').optional().isString(),
  body('status').optional().isIn(['PENDING','IN_PROGRESS','COMPLETED']),
  body('priority').optional().isIn(['LOW','MEDIUM','HIGH']),
  body('dueDate').optional({ nullable: true }).isISO8601().withMessage('dueDate must be an ISO date'),
  validate
], createTask);

router.put('/:id', [
  param('id').isMongoId().withMessage('Invalid Task ID'),
  body('title').optional().trim().notEmpty().isLength({ max: 100 }).withMessage('Title must be between 1 and 100 characters'),
  body('description').optional().isString(),
  body('status').optional().isIn(['PENDING','IN_PROGRESS','COMPLETED']),
  body('priority').optional().isIn(['LOW','MEDIUM','HIGH']),
  body('dueDate').optional({ nullable: true }).isISO8601(),
  validate
], updateTask);

router.patch('/:id/status', [
  param('id').isMongoId().withMessage('Invalid Task ID'),
  body('status').isIn(['PENDING','IN_PROGRESS','COMPLETED']).withMessage('Invalid status value'),
  validate
], updateStatus);

router.delete('/:id', [
  param('id').isMongoId().withMessage('Invalid Task ID'),
  validate
], deleteTask);

module.exports = router;