const EventEmitter = require("events");

// Create EventEmitter object
const event = new EventEmitter();

// Register an event
event.on("greet", function () {
  console.log("Hello Students!");
});

// Trigger the event
event.emit("greet");