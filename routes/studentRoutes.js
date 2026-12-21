
const express = require("express");
const router = express.Router();

const Student = require("../models/Student");

router.post("/", async (req, res) => {
    try {
        const student = new Student(req.body);

        const savedStudent = await student.save();

        res.status(201).json(savedStudent);

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Roll number already exists"
            });
        }

        res.status(400).json({
            message: error.message
        });
    }
});



router.get("/", async (req, res) => {
    try {
        const students = await Student.find();

        res.status(200).json(students);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});



router.get("/:id", async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json(student);

    } catch (error) {
        res.status(400).json({
            message: "Invalid student ID"
        });
    }
});



router.put("/:id", async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json(student);

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Roll number already exists"
            });
        }

        res.status(400).json({
            message: error.message
        });
    }
});



router.delete("/:id", async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            message: "Invalid student ID"
        });
    }
});

module.exports = router;
