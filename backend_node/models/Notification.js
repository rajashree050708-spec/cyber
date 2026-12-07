import mongoose from 'mongoose';

const NotificationSchema = new mongoose.Schema({
  fileName: { type: String, required: true },
  userName: { type: String, required: true },
  malwareName: { type: String, required: true },
  severity: { type: String, enum: ['High', 'Critical'], required: true },
  isRead: { type: Boolean, default: false },
}, { timestamps: true });

export default mongoose.model('Notification', NotificationSchema);
