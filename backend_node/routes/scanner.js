import express from 'express';
import multer from 'multer';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { readDb, writeDb } from '../utils/db.js';

const router = express.Router();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uploadDir = path.resolve(__dirname, '../uploads');

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const upload = multer({ dest: uploadDir });

// POST /api/scanner/scan
router.post('/scan', upload.single('file'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded' });
  }

  const userName = req.user ? req.user.name : 'Guest User';
  const filePath = req.file.path;
  const fileName = req.file.originalname;
  let isClean = true;
  let virusName = '';
  let sha256Hash = '';

  try {
    const fileBuffer = fs.readFileSync(filePath);
    sha256Hash = crypto.createHash('sha256').update(fileBuffer).digest('hex');

    const lowerName = fileName.toLowerCase();
    const contentStr = fileBuffer.toString('utf8', 0, Math.min(fileBuffer.length, 1024));

    if (lowerName.endsWith('.bat') || lowerName.endsWith('.cmd')) {
      isClean = false;
      virusName = 'Trojan.BAT.Generic';
    } else if (lowerName.includes('eicar') || contentStr.includes('EICAR-STANDARD-ANTIVIRUS-TEST-FILE')) {
      isClean = false;
      virusName = 'EICAR-Test-Signature';
    } else if (lowerName.includes('malware') || lowerName.includes('trojan') || lowerName.includes('ransomware')) {
      isClean = false;
      virusName = 'Win32.Threat.Generic';
    }
  } catch (err) {
    console.error('Scan processing error:', err);
  } finally {
    try {
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    } catch (_) {}
  }

  const db = readDb();
  if (!Array.isArray(db.scanHistory)) db.scanHistory = [];
  if (!Array.isArray(db.notifications)) db.notifications = [];

  const scanRecord = {
    _id: `SCAN-${Date.now()}`,
    fileName,
    fileType: req.file.mimetype || 'application/octet-stream',
    fileSize: req.file.size || 0,
    sha256Hash,
    scanStatus: isClean ? 'Safe' : 'Infected',
    riskLevel: isClean ? 'Low' : 'Critical',
    virusName: virusName || undefined,
    userId: req.user ? req.user.id : 'guest',
    userName,
    createdAt: new Date().toISOString()
  };

  db.scanHistory.unshift(scanRecord);

  // If infected, alert admin via notifications table
  if (!isClean) {
    const notification = {
      _id: `NOTIF-${Date.now()}`,
      fileName,
      userName,
      malwareName: virusName || 'Malicious Payload',
      severity: 'Critical',
      isRead: false,
      createdAt: new Date().toISOString()
    };
    db.notifications.unshift(notification);
  }

  writeDb(db);
  return res.json(scanRecord);
});

// GET /api/scanner/history
router.get('/history', (req, res) => {
  const db = readDb();
  if (!Array.isArray(db.scanHistory)) return res.json([]);

  if (req.user && req.user.id) {
    if (req.user.role === 'admin') {
      return res.json(db.scanHistory);
    }
    const userScans = db.scanHistory.filter(s => s.userId === req.user.id);
    return res.json(userScans);
  }

  return res.json(db.scanHistory.slice(0, 10));
});

export default router;
