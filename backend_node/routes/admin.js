import express from 'express';
import { readDb, writeDb } from '../utils/db.js';

const router = express.Router();

// GET /api/admin/notifications
router.get('/notifications', (req, res) => {
  try {
    const db = readDb();
    if (!Array.isArray(db.notifications)) db.notifications = [];
    res.json(db.notifications);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching notifications' });
  }
});

// PUT /api/admin/notifications/:id/read
router.put('/notifications/:id/read', (req, res) => {
  try {
    const db = readDb();
    if (!Array.isArray(db.notifications)) db.notifications = [];
    const notification = db.notifications.find(n => n._id === req.params.id);
    if (notification) {
      notification.isRead = true;
      writeDb(db);
      return res.json(notification);
    }
    res.status(404).json({ message: 'Notification not found' });
  } catch (error) {
    res.status(500).json({ message: 'Error updating notification' });
  }
});

// DELETE /api/admin/notifications/:id
router.delete('/notifications/:id', (req, res) => {
  try {
    const db = readDb();
    if (!Array.isArray(db.notifications)) db.notifications = [];
    db.notifications = db.notifications.filter(n => n._id !== req.params.id);
    writeDb(db);
    res.json({ message: 'Notification deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting notification' });
  }
});

// POST /api/admin/notify-user
router.post('/notify-user', (req, res) => {
  const { userName, message } = req.body;
  if (!userName || !message) {
    return res.status(400).json({ message: 'User name and message are required' });
  }

  const db = readDb();
  if (!Array.isArray(db.activities)) db.activities = [];

  const activity = {
    id: String(Date.now()),
    action: `Warning sent to ${userName}`,
    target: message,
    user: req.user ? req.user.name : 'System Administrator',
    timestamp: new Date().toISOString(),
    type: 'admin'
  };
  db.activities.unshift(activity);
  writeDb(db);

  res.json({ message: `Warning notification delivered to ${userName}` });
});

export default router;
