const express = require('express');
const cors = require('cors');
const { getStats } = require('./controllers/taskController');
const taskRoutes = require('./routes/taskRoutes');
const errorHandler = require('./middleware/errorHandler');
const notFound = require('./middleware/notFound');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ data: { status: 'OK', timestamp: new Date().toISOString() } });
});

app.get('/api/stats', getStats);
app.use('/api/tasks', taskRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;