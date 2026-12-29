const EventEmitter = require("events");

const event = new EventEmitter();

//Passing data through events
event.on("student", function (name) {
  // on -> Registers the listiner
  console.log("Student Name:", name);
});

event.emit("student", "Ravi"); // Triggers an event

event.emit("student", "Priya");

event.emit("student", "Arun");