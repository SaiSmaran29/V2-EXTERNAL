const express = require("express");
const router = express.Router();

let students = [];


router.post("/", (req, res) => {
    const newStudent = {
        id: students.length + 1,
        name: req.body.name,
        age: req.body.age
    };
    students.push(newStudent);
    res.json(newStudent);
});


router.get("/", (req, res) => {
    res.json(students);
});


router.get("/:id", (req, res) => {
    const student = students.find(s => s.id == req.params.id);
    if (!student) return res.status(404).json({ message: "Not found" });
    res.json(student);
});


router.put("/:id", (req, res) => {
    const student = students.find(s => s.id == req.params.id);
    if (!student) return res.status(404).json({ message: "Not found" });

    student.name = req.body.name || student.name;
    student.age = req.body.age || student.age;

    res.json(student);
});


router.delete("/:id", (req, res) => {
    students = students.filter(s => s.id != req.params.id);
    res.json({ message: "Deleted" });
});

module.exports = router;