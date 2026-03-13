/**
 * In-memory store shared by user microservices (example only).
 * In production this would be a database or separate data service.
 */
const users = new Map();

function createUser(id, data) {
  users.set(id, { id, ...data, createdAt: new Date().toISOString() });
  return users.get(id);
}

function listUsers() {
  return Array.from(users.values());
}

function deleteUser(id) {
  return users.delete(id);
}

function getUser(id) {
  return users.get(id);
}

module.exports = { createUser, listUsers, deleteUser, getUser };
