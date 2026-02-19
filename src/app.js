const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const compression = require('compression');
const cookieParser = require('cookie-parser');
const authrouter = require('./routes/auth.route');
const caseStudyRouter = require('./routes/caseStudy.route');
const userrouter = require('./routes/user.route');
const rolerouter = require('./routes/role.route');

const app = express();

/* -------- Middlewares -------- */
app.use(helmet());
app.use(cors({ origin: '*' }));
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));
app.use(cookieParser());
app.use(compression());
app.use(morgan('dev'));

/* -------- Health Check -------- */
app.get('/health', (req, res) => {
  res.json({ status: 'OK', uptime: process.uptime() });
});

/* -------- Routes -------- */
app.use('/api/auth', authrouter);
app.use('/api/users', userrouter);
app.use('/api/roles', rolerouter);
app.use('/api/case-studies', caseStudyRouter);

app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Role-Based Access Control System' });
});

/* -------- 404 -------- */
app.use('*', (req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

module.exports = app;

