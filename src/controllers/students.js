import * as studentService from '../services/students.js';

export const getStudentsController = async (req, res) => {
  const students = await studentService.getAllStudents();
  res.status(200).json({
    status: 200,
    message: 'Ogrenciler getirildi',
    data: students,
  });
};

export const createStudentController = async (req, res) => {
  const student = await studentService.createStudent(req.body);
  res.status(201).json({
    status: 201,
    message: 'Ogrenci olusturuldu',
    data: student,
  });
};
