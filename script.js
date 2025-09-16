// Install dependencies first:
// npm install express multer

const express = require('express');
const multer = require('multer');
const path = require('path');
const app = express();

// Configure multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // folder to store files
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); // unique filename
  }
});

const upload = multer({ storage: storage });

// API route to upload video
app.post('/upload', upload.single('video'), (req, res) => {
  if (!req.file) {
    return res.status(400).send({ message: "No file uploaded" });
  }
  res.send({
    message: "Video uploaded successfully!",
    filename: req.file.filename,
    path: req.file.path,
    size: req.file.size
  });
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});