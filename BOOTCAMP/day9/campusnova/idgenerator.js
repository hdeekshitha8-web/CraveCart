function generateStudentId() {
  return "CN" + Date.now();
}

module.exports = generateStudentId;