// Import Express (CommonJS syntax)
const express = require("express");

// Create the app and choose the port
const app = express();
const PORT = 3000;

// Middleware: parses incoming JSON bodies into req.body (must come before the routes)
app.use(express.json());

// In-memory data: resets every time the server restarts
const students = [{ id: 1, name: "Abel" }];

// GET / : plain text welcome message
app.get("/", (req, res) => {
  res.type("text").send("Hello from Nani Express Server!");
});

// GET /api/bootcamp : bootcamp information
app.get("/api/bootcamp", (req, res) => {
  res.json({ bootcamp: "ASTU Development Division", topic: "Express 1" });
});

// GET /api/students : all students
app.get("/api/students", (req, res) => {
  res.status(200).json(students);
});

// POST /api/students : add a new student
app.post("/api/students", (req, res) => {
  // req.body is undefined if no JSON was sent, so "?." prevents a crash
  const name = req.body?.name;

  // Reject a missing, empty, blank or non-text name
  if (typeof name !== "string" || name.trim() === "") {
    return res.status(400).json({ error: "name is required" });
  }

  const newStudent = { id: students.length + 1, name: name };
  students.push(newStudent);

  // 201 means a new resource was created
  res.status(201).json(newStudent);
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
