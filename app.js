const log = require("./logger");

function processUserInput(input) {
  try {
    // Input validation
    if (typeof input !== "string") {
      throw new Error("Input must be a string");
    }
    if (input.trim() === "") {
      throw new Error("Input cannot be empty");
    }

    // Business logic (dummy for now)
    log("info", "Input processed successfully", { input });
    return `Processed: ${input}`;
  } catch (err) {
    log("error", "Error processing input", {
      input,
      error: err.message,
      stack: err.stack,
    });
    return "Oops! Something went wrong. Please provide valid input.";
  }
}

console.log(processUserInput("Hello World"));   