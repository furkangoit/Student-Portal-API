const mockStudents = [
  { id: 1, name: 'Ali', grade: '10' },
  { id: 2, name: 'Ayse', grade: '11' },
];

export const getAllStudents = async () => {
  return mockStudents;
};

export const createStudent = async (payload) => {
  const newStudent = { id: Date.now(), ...payload };
  mockStudents.push(newStudent);
  return newStudent;
};
