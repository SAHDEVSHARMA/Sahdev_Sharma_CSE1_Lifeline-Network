// Express.js version of the main API router
const express = require('express');
const router = express.Router();

// Import sub-routers
const driverRouter = require('./driver/route');
const emergencyRouter = require('./emergency/route');
const hospitalRouter = require('./hospital/route');
const notificationsRouter = require('./notifications/route');

router.use('/driver', driverRouter);
router.use('/emergency', emergencyRouter);
router.use('/hospital', hospitalRouter);
router.use('/notifications', notificationsRouter);

router.get('/', (req, res) => {
  res.json({ message: 'Lifeline Network API is running' });
});

module.exports = router;
