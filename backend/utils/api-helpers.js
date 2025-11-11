/**
 * API Helper Functions for Express.js Backend
 */

function successResponse(data, message = 'Success') {
  return {
    success: true,
    message,
    data
  };
}

function errorResponse(message = 'Error occurred', details = null) {
  return {
    success: false,
    message,
    details
  };
}

function handleApiError(error, context = 'API operation') {
  console.error(`Error in ${context}:`, error);
  
  // Don't expose internal error details in production
  const isDevelopment = process.env.NODE_ENV === 'development';
  
  return {
    success: false,
    message: isDevelopment ? error.message : 'Internal server error',
    details: isDevelopment ? error.stack : null
  };
}

function validateRequiredFields(data, requiredFields) {
  const missingFields = [];
  
  requiredFields.forEach(field => {
    if (!data[field]) {
      missingFields.push(field);
    }
  });
  
  if (missingFields.length > 0) {
    throw new Error(`Missing required fields: ${missingFields.join(', ')}`);
  }
}

module.exports = {
  successResponse,
  errorResponse,
  handleApiError,
  validateRequiredFields
};
