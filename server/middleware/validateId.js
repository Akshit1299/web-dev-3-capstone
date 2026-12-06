const mongoose = require('mongoose');
const ApiError = require('../utils/ApiError');

module.exports = (req, res, next, value) => {
  if (!mongoose.isValidObjectId(value)) {
    return next(new ApiError(404, 'Record not found'));
  }
  next();
};
