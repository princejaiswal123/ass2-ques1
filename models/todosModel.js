const fs = require('fs');
const path = require('path');
const dbPath = path.join(__dirname, '..', 'db.json');
function readTodos() {
  return JSON.parse(fs.readFileSync(dbPath, 'utf8'));
}
function writeTodos(data) {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
}
module.exports = { readTodos, writeTodos }
