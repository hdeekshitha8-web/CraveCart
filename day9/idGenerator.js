function generateStudentId() {
  return "CN" + Date.now();
}
console.log(generateStudentId());
module.exports = generateStudentId;