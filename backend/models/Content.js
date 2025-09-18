const mongoose = require('mongoose');

const contentSchema = new mongoose.Schema({
  type: { type: String, required: true }, // e.g., "blog", "contact"
  fields: { type: Object, required: true }, // JSON object for dynamic fields, e.g., { title: "My Blog", body: "Content..." }
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Content', contentSchema);