const fs = require("fs");

//Create a file  -  fs.writeFile("filename", "data", callback);
fs.writeFile("students.txt", "Hello Students!", function (error) {
  if (error) {
    console.log(error);
  } else {
    console.log("File created successfully");
  }
});

//Append data to file  -  fs.appendFile("filename", "new data", callback);
fs.appendFile("students.txt", "\nName: Ravi", function (error) {
  if (error) {
    console.log(error);
  } else {
    console.log("Data added successfully");
  }
});

//Read file  -  fs.readFile("filename", "utf8", callback);
fs.readFile("students.txt", "utf8", function (error, data) {
  if (error) {
    console.log(error);
  } else {
    console.log(data);
  }
});

//Delete file  -  fs.unlink("filename", callback);
fs.unlink("student.txt", function (error) {
  if (error) {
    console.log(error);
  } else {
    console.log("File deleted successfully");
  }
});

//Check weather file exists

if (fs.existsSync("students.txt")) {
  console.log("File exists");
} else {
  console.log("File does not exist");
}

//Synchronous file  handling
console.log("Program Started");

const data = fs.readFileSync("students.txt", "utf8");

console.log(data);

console.log("Program Ended");

console.log("Program Started");

//Asynchronous file handling
fs.readFile("students.txt", "utf8", function (error, data) {
  if (error) {
    console.log(error);
  } else {
    console.log(data);
  }
});

console.log("Program Ended");

