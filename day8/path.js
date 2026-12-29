const path = require("path");

let fileName = "student.txt";

console.log(path.basename(fileName)); // returns file name

console.log(path.extname(fileName)); // retuns file extension name

console.log(path.dirname("C:/Students/student.txt")); // returns directory name