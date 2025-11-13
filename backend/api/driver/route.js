const express = require('express');
const router = express.Router();
const { getDB } = require('../../config/database');
const { successResponse, errorResponse, handleApiError, validateRequiredFields } = require('../../utils/api-helpers');

// Update driver location
router.post('/update-location', async (req, res) => {
  try {
    validateRequiredFields(req.body, ['driverId', 'location']);
    const { driverId, location } = req.body;
    
    const db = getDB();
    const stmt = db.prepare(`
      UPDATE drivers
      SET latitude = ?, longitude = ?, last_location_update = ?
      WHERE id = ?
    `);
    
    stmt.run([location.latitude, location.longitude, new Date().toISOString(), driverId], function(err) {
      if (err) {
        return res.status(500).json(handleApiError(err, 'updateDriverLocation'));
      }
      res.json(successResponse({}, 'Driver location updated successfully'));
    });
  } catch (error) {
    res.status(400).json(handleApiError(error, 'updateDriverLocation'));
  }
});

// Update driver availability
router.post('/update-availability', async (req, res) => {
  try {
    validateRequiredFields(req.body, ['driverId', 'available']);
    const { driverId, available } = req.body;
    
    const db = getDB();
    const stmt = db.prepare(`
      UPDATE drivers
      SET available = ?
      WHERE id = ?
    `);
    
    stmt.run([available ? 1 : 0, driverId], function(err) {
      if (err) {
        return res.status(500).json(handleApiError(err, 'updateDriverAvailability'));
      }
      res.json(successResponse({}, 'Driver availability updated successfully'));
    });
  } catch (error) {
    res.status(400).json(handleApiError(error, 'updateDriverAvailability'));
  }
});

// Get emergency requests for driver
router.get('/emergency-requests/:driverId', async (req, res) => {
  try {
    const { driverId } = req.params;
    const { status } = req.query;
    
    const db = getDB();
    let query = `
      SELECT id, patient_id, patient_name, latitude, longitude, status, created_at, hospital_id
      FROM emergency_requests
      WHERE driver_id = ?
    `;
    
    let params = [driverId];
    
    if (status) {
      query += ' AND status = ?';
      params.push(status);
    }
    
    query += ' ORDER BY created_at DESC';
    
    const stmt = db.prepare(query);
    stmt.all(params, (err, rows) => {
      if (err) {
        return res.status(500).json(handleApiError(err, 'getEmergencyRequests'));
      }
      
      const requests = rows.map(row => ({
        id: row.id,
        patientId: row.patient_id,
        patientName: row.patient_name,
        location: {
          latitude: row.latitude,
          longitude: row.longitude
        },
        status: row.status,
        createdAt: row.created_at,
        hospitalId: row.hospital_id
      }));
      
      res.json(successResponse({ requests }, 'Emergency requests retrieved successfully'));
    });
  } catch (error) {
    res.status(500).json(handleApiError(error, 'getEmergencyRequests'));
  }
});

module.exports = router;
