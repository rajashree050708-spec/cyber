import express from 'express';
import multer from 'multer';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { insertScan, listScans, insertNotification } from '../database/crud.js';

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
  const userId = req.user ? req.user.id : 'guest';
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

  const scanRecord = insertScan({
    id: `SCAN-${Date.now()}`,
    file_name: fileName,
    file_type: req.file.mimetype || 'application/octet-stream',
    file_size: req.file.size || 0,
    sha256_hash: sha256Hash,
    scan_status: isClean ? 'Safe' : 'Infected',
    risk_level: isClean ? 'Low' : 'Critical',
    virus_name: virusName || null,
    user_id: userId,
    user_name: userName
  });

  // If infected, automatically alert admin in notifications table
  if (!isClean) {
    insertNotification({
      id: `NOTIF-${Date.now()}`,
      file_name: fileName,
      user_name: userName,
      malware_name: virusName || 'Malicious Payload',
      severity: 'Critical'
    });
  }

  return res.json({
    ...scanRecord,
    _id: scanRecord.id,
    fileName: scanRecord.file_name,
    fileType: scanRecord.file_type,
    fileSize: scanRecord.file_size,
    sha256Hash: scanRecord.sha256_hash,
    scanStatus: scanRecord.scan_status,
    riskLevel: scanRecord.risk_level,
    virusName: scanRecord.virus_name,
    createdAt: scanRecord.created_at
  });
});

// GET /api/scanner/history
router.get('/history', (req, res) => {
  const userId = req.user && req.user.role !== 'admin' ? req.user.id : '';
  const result = listScans({ user_id: userId, page: 1, limit: 50 });
  const mapped = result.records.map(r => ({
    ...r,
    _id: r.id,
    fileName: r.file_name,
    fileType: r.file_type,
    fileSize: r.file_size,
    sha256Hash: r.sha256_hash,
    scanStatus: r.scan_status,
    riskLevel: r.risk_level,
    virusName: r.virus_name,
    createdAt: r.created_at
  }));
  res.json(mapped);
});

export default router;
