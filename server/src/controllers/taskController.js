const Task = require('../models/Task');

exports.getTasks = async (req, res, next) => {
  try {
    const page = Number.parseInt(req.query.page, 10) || 1;
    const limit = Math.min(Number.parseInt(req.query.limit, 10) || 10, 100);
    const skip = (page - 1) * limit;

    const filter = {};

    if (req.query.search) {
      const search = req.query.search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    if (req.query.status) {
      filter.status = req.query.status;
    }

    if (req.query.priority) {
      filter.priority = req.query.priority;
    }

    const sortOptions = {
      createdAt: 'createdAt',
      '-createdAt': '-createdAt',
      dueDate: 'dueDate',
      '-dueDate': '-dueDate'
    };
    const sort = sortOptions[req.query.sort] || '-createdAt';
    const [tasks, total] = await Promise.all([
      Task.find(filter).sort(sort).skip(skip).limit(limit),
      Task.countDocuments(filter)
    ]);

    res.json({
      data: tasks,
      meta: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    next(error);
  }
};

exports.getTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.json({ data: task });
  } catch (error) {
    next(error);
  }
};

exports.createTask = async (req, res, next) => {
  try {
    const task = new Task(req.body);
    await task.save();
    res.status(201).json({ data: task });
  } catch (error) {
    next(error);
  }
};

exports.updateTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.json({ data: task });
  } catch (error) {
    next(error);
  }
};

exports.updateStatus = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    );
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.json({ data: task });
  } catch (error) {
    next(error);
  }
};

exports.deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.json({ data: { id: task._id }, meta: { success: true } });
  } catch (error) {
    next(error);
  }
};

exports.getStats = async (req, res, next) => {
  try {
    const total = await Task.countDocuments();

    const byStatus = await Task.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    const byPriority = await Task.aggregate([
      { $group: { _id: '$priority', count: { $sum: 1 } } }
    ]);

    const overdue = await Task.countDocuments({
      dueDate: { $lt: new Date() },
      status: { $ne: 'COMPLETED' }
    });

    const statusMap = {};
    byStatus.forEach((item) => {
      statusMap[item._id] = item.count;
    });

    const priorityMap = {};
    byPriority.forEach((item) => {
      priorityMap[item._id] = item.count;
    });

    res.json({
      data: {
        total,
        pending: statusMap.PENDING || 0,
        inProgress: statusMap.IN_PROGRESS || 0,
        completed: statusMap.COMPLETED || 0,
        highPriority: priorityMap.HIGH || 0,
        overdue
      }
    });
  } catch (error) {
    next(error);
  }
};