const express = require('express');
const router = express.Router();
const { getDB } = require('../../config/database');
const { successResponse, errorResponse, handleApiError, validateRequiredFields } = require('../../utils/api-helpers');
const crypto = require('crypto');

// Create emergency request
router.post('/create', async (req, res) => {
  try {
    validateRequiredFields(req.body, ['patientId', 'patientName', 'location']);
    const { patientId, patientName, location } = req.body;
    
    const db = getDB();
    const id = crypto.randomUUID();
    const createdAt = new Date().toISOString();
    
    const stmt = db.prepare(`
      INSERT INTO emergency_requests (id, patient_id, patient_name, latitude, longitude, status, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);
    
    stmt.run([id, patientId, patientName, location.latitude, location.longitude, 'pending', createdAt], function(err) {
      if (err) {
        return res.status(500).json(handleApiError(err, 'createEmergencyRequest'));
      }
      
      const request = {
        id,
        patientId,
        patientName,
        location,
        status: 'pending',
        createdAt
      };
      
      res.json(successResponse({ request }, 'Emergency request created successfully'));
    });
  } catch (error) {
    res.status(400).json(handleApiError(error, 'createEmergencyRequest'));
  }
});

// Get nearby hospitals
router.post('/nearby-hospitals', async (req, res) => {
  try {
    validateRequiredFields(req.body, ['location']);
    const { location, radius = 10 } = req.body;
    
    const db = getDB();
    const stmt = db.prepare(`
      SELECT id, name, latitude, longitude, services, available
      FROM hospitals
      WHERE available = 1
    `);
    
    stmt.all([], (err, rows) => {
      if (err) {
        return res.status(500).json(handleApiError(err, 'getNearbyHospitals'));
      }
      
      const hospitals = rows.map(row => ({
        id: row.id,
        name: row.name,
        location: {
          latitude: row.latitude,
          longitude: row.longitude
        },
        services: JSON.parse(row.services || '[]'),
        available: Boolean(row.available)
      }));
      
      res.json(successResponse({ hospitals }, 'Nearby hospitals retrieved successfully'));
    });
  } catch (error) {
    res.status(400).json(handleApiError(error, 'getNearbyHospitals'));
  }
});

// Accept emergency request
router.post('/accept', async (req, res) => {
  try {
    validateRequiredFields(req.body, ['requestId', 'driverId', 'driverName']);
    const { requestId, driverId, driverName } = req.body;
    
    const db = getDB();
    const stmt = db.prepare(`
      UPDATE emergency_requests
      SET status = 'accepted', driver_id = ?
      WHERE id = ? AND status = 'pending'
    `);
    
    stmt.run([driverId, requestId], function(err) {
      if (err) {
        return res.status(500).json(handleApiError(err, 'acceptEmergencyRequest'));
      }
      
      if (this.changes === 0) {
        return res.status(404).json(errorResponse('Emergency request not found or already accepted'));
      }
      
      res.json(successResponse({}, 'Emergency request accepted successfully'));
    });
  } catch (error) {
    res.status(400).json(handleApiError(error, 'acceptEmergencyRequest'));
  }
});

module.exports = router;
