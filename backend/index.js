const express = require("express");
const cors = require("cors");
const mongoose = require('mongoose');
const Student = require('./Student');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/studentdb")
  .then(() => console.log("Da ket noi thanh cong"))
  .catch(err => console.error("Loi ket noi"));

app.get("/", (req, res) => {
  res.send("Server đang chạy...");
});

app.get('/api/students', async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/students/:id', async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ error: "Invalid student ID" });
  }

  try {
    const student = await Student.findById(id);
    console.log("SDA")

    if (!student) {
        console.log("SDA")
      return res.status(404).json({ error: "Student not found + kdasdnaskdasdkan" });
    }
    res.json(student);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/students', async (req, res) => {
  try {
    const newStudent = await Student.create(req.body);
    res.status(201).json(newStudent);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

app.put('/api/students/:id', async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ error: "Invalid student ID" });
  }

  try {
    const updatedStu = await Student.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
    if (!updatedStu) {
      return res.status(404).json({ error: "Student not found" });
    }
    res.json(updatedStu);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.listen(PORT, () => console.log(`Server chạy tại http://localhost:${PORT}`));
