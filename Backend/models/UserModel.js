const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  role: { type: String, default: "candidate" },
  refreshTokens: { type: [String], default: [] } // For storing refresh tokens
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
