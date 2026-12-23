require('dotenv').config();
const express = require('express');
const { notFound, errorHandler } = require('./middlewares/errors');

const app = express();
app.use(express.json());

app.use('/users', require('./routes/users'));
app.use('/projects', require('./routes/projects'));
app.use('/tasks', require('./routes/tasks'));
app.use('/comments', require('./routes/comments'));
app.use('/tags', require('./routes/tags'));
app.use('/attachments', require('./routes/attachments'));

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
