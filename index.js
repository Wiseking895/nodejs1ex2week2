const express = require("express");
const path = require("path");

const server = express();

// Serve static files from /public (CSS, images, etc.)
server.use(express.static(path.join(__dirname, "public")));

// Route handlers that send the corresponding HTML files
server.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

server.get("/about", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "about.html"));
});

server.get("/contact", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "contact.html"));
});

// 404 handler - send a static 404 page
server.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, "public", "404.html"));
});

// Use 127.0.0.1 or omit the host entirely
const PORT = 3003;
server.listen(PORT, "127.0.0.1", () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
