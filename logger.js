const fs = require("fs");

function logMessage(message) {
  fs.appendFile("log.txt", message + "\n", (err) => {
    if (err) {
      console.err("Ошибка записи:", err);
    }
  });
}

module.exports = { logMessage };
