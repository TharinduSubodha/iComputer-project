import Student from "../models/student.js";

async function createStudentAsync(req, res) {
  if (req.user == null) {
    res.json({
      message: "Unauthorized. Please log in to create a student.",
    });
    return;
  }
  if (!req.user.isAdmin) {
    res.json({
      message: "Only admins can create students.",
    });
    return;
  }

  try {
    const newStudent = new Student({
      name: req.body.name,
      age: req.body.age,
      city: req.body.city,
    });

    await newStudent.save();
    res.json({
      message: "Student " + req.body.name + " created successfully",
    });
  } catch (error) {
    console.error("Error creating student:", error);
  }
}

function getAllStudents(req, res) {
  Student.find().then((students) => {
    res.json(students);
  });
}

export { createStudentAsync, getAllStudents };
