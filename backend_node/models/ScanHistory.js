import mongoose from 'mongoose';

const ScanHistorySchema = new mongoose.Schema({
  fileName: { type: String, required: true },
  fileType: { type: String },
  fileSize: { type: Number }, // in bytes
  sha256Hash: { type: String, required: true },
  scanStatus: { type: String, enum: ['Safe', 'Infected', 'Failed'], required: true },
  riskLevel: { type: String, enum: ['Low', 'High', 'Unknown'], required: true },
  virusName: { type: String },
  userId: { type: String, required: true }, // Simple string ID for now based on the mock users
}, { timestamps: true });

export default mongoose.model('ScanHistory', ScanHistorySchema);
