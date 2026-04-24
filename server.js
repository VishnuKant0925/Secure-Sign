const express = require('express');
const multer = require('multer');
const crypto = require('crypto');
const forge = require('node-forge');
const path = require('path');
const fs = require('fs');

const app = express();
const upload = multer({ storage: multer.memoryStorage() });

app.use(express.static('public'));
app.use(express.json({ limit: '10mb' }));

// ─── Generate RSA Key Pair ───────────────────────────────────────────────────
app.get('/api/generate-keys', (req, res) => {
  try {
    const { privateKey, publicKey } = crypto.generateKeyPairSync('rsa', {
      modulusLength: 2048,
      publicKeyEncoding: { type: 'spki', format: 'pem' },
      privateKeyEncoding: { type: 'pkcs8', format: 'pem' }
    });
    res.json({ privateKey, publicKey });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── Compute Hashes ──────────────────────────────────────────────────────────
app.post('/api/hash', upload.single('file'), (req, res) => {
  try {
    const data = req.file ? req.file.buffer : Buffer.from(req.body.text || '', 'utf8');
    const md5    = crypto.createHash('md5').update(data).digest('hex');
    const sha1   = crypto.createHash('sha1').update(data).digest('hex');
    const sha256 = crypto.createHash('sha256').update(data).digest('hex');
    const sha512 = crypto.createHash('sha512').update(data).digest('hex');
    res.json({ md5, sha1, sha256, sha512 });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── Sign Document ───────────────────────────────────────────────────────────
app.post('/api/sign', upload.single('file'), (req, res) => {
  try {
    const data = req.file ? req.file.buffer : Buffer.from(req.body.text || '', 'utf8');
    const privateKeyPem = req.body.privateKey;

    if (!privateKeyPem) return res.status(400).json({ error: 'Private key required' });

    const sign = crypto.createSign('SHA256');
    sign.update(data);
    sign.end();
    const signature = sign.sign(privateKeyPem, 'base64');

    const sha256 = crypto.createHash('sha256').update(data).digest('hex');
    const md5    = crypto.createHash('md5').update(data).digest('hex');
    const sha1   = crypto.createHash('sha1').update(data).digest('hex');

    res.json({ signature, hashes: { md5, sha1, sha256 } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── Verify Signature ────────────────────────────────────────────────────────
app.post('/api/verify', upload.single('file'), (req, res) => {
  try {
    const data = req.file ? req.file.buffer : Buffer.from(req.body.text || '', 'utf8');
    const { publicKey, signature } = req.body;

    if (!publicKey || !signature) return res.status(400).json({ error: 'Public key and signature required' });

    const verify = crypto.createVerify('SHA256');
    verify.update(data);
    verify.end();
    const isValid = verify.verify(publicKey, signature, 'base64');

    const sha256 = crypto.createHash('sha256').update(data).digest('hex');
    const md5    = crypto.createHash('md5').update(data).digest('hex');
    const sha1   = crypto.createHash('sha1').update(data).digest('hex');

    res.json({ valid: isValid, hashes: { md5, sha1, sha256 } });
  } catch (err) {
    res.status(500).json({ error: 'Verification failed: ' + err.message });
  }
});

// ─── Start ───────────────────────────────────────────────────────────────────
const PORT = 3000;
app.listen(PORT, () => console.log(`SecureSign running → http://localhost:${PORT}`));
