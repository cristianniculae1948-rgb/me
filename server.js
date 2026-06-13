const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'waitlist.json');

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

function readWaitlist() {
  if (!fs.existsSync(DATA_FILE)) return [];
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
}

function writeWaitlist(entries) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(entries, null, 2));
}

app.post('/api/waitlist', (req, res) => {
  const { email } = req.body;

  if (!email || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }

  const entries = readWaitlist();
  const normalized = email.trim().toLowerCase();

  if (entries.some((e) => e.email === normalized)) {
    return res.status(200).json({ message: "You're already on the list!" });
  }

  entries.push({ email: normalized, joinedAt: new Date().toISOString() });
  writeWaitlist(entries);

  res.status(201).json({ message: "You're on the list! We'll be in touch soon." });
});

app.get('/api/waitlist/count', (req, res) => {
  res.json({ count: readWaitlist().length });
});

app.listen(PORT, () => {
  console.log(`Flowsmith AI landing page running at http://localhost:${PORT}`);
});
