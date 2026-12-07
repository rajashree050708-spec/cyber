import express from 'express';
import {
  listNotifications,
  markNotificationAsRead,
  deleteNotification,
  recordActivity
} from '../database/crud.js';

const router = express.Router();

// GET /api/admin/notifications
router.get('/notifications', (req, res) => {
  try {
    const { search, unreadOnly, page, limit } = req.query;
    const result = listNotifications({
      search,
      unreadOnly: unreadOnly === 'true',
      page: Number(page) || 1,
      limit: Number(limit) || 50
    });
    // Return array directly for backward compatibility with frontend expecting array
    res.json(result.records);
  } catch (error) {
    console.error('Error fetching notifications:', error);
    res.status(500).json({ message: 'Error fetching notifications' });
  }
});

// PUT /api/admin/notifications/:id/read
router.put('/notifications/:id/read', (req, res) => {
  try {
    markNotificationAsRead(req.params.id);
    res.json({ success: true, message: 'Notification marked as read' });
  } catch (error) {
    console.error('Error updating notification:', error);
    res.status(500).json({ message: 'Error updating notification' });
  }
});

// DELETE /api/admin/notifications/:id
router.delete('/notifications/:id', (req, res) => {
  try {
    deleteNotification(req.params.id);
    res.json({ message: 'Notification deleted successfully' });
  } catch (error) {
    console.error('Error deleting notification:', error);
    res.status(500).json({ message: 'Error deleting notification' });
  }
});

// POST /api/admin/notify-user
router.post('/notify-user', (req, res) => {
  const { userName, message } = req.body;
  if (!userName || !message) {
    return res.status(400).json({ message: 'User name and message are required' });
  }

  try {
    const activity = recordActivity({
      action: `Warning sent to ${userName}`,
      target: message,
      user: req.user ? req.user.name : 'System Administrator',
      type: 'admin'
    });

    res.json({ message: `Warning notification delivered to ${userName}`, activity });
  } catch (error) {
    console.error('Error recording admin warning:', error);
    res.status(500).json({ message: 'Failed to record warning' });
  }
});

export default router;
