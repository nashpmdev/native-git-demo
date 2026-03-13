const express = require('express');
const path = require('path');
const createUserRouter = require('./services/create-user/route');
const listUsersRouter = require('./services/list-users/route');
const deleteUserRouter = require('./services/delete-user/route');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Mount microservices: Create and List both use /users (method different)
app.use('/users', createUserRouter);
app.use('/users', listUsersRouter);
app.use('/users/delete', deleteUserRouter);

// Serve OpenAPI specs (each microservice has its own)
app.get('/specs/create-user', (_req, res) => {
  res.sendFile(path.join(__dirname, 'services/create-user/openapi.yaml'));
});
app.get('/specs/list-users', (_req, res) => {
  res.sendFile(path.join(__dirname, 'services/list-users/openapi.yaml'));
});
app.get('/specs/delete-user', (_req, res) => {
  res.sendFile(path.join(__dirname, 'services/delete-user/openapi.yaml'));
});
app.get('/specs/users-api', (_req, res) => {
  res.sendFile(path.join(__dirname, 'openapi.yaml'));
});

// Health
app.get('/health', (_req, res) => res.json({ status: 'ok' }));

app.listen(PORT, () => {
  console.log(`Users API running at http://localhost:${PORT}`);
  console.log('  POST /users          - Create user (spec: /specs/create-user)');
  console.log('  GET  /users          - List users (spec: /specs/list-users)');
  console.log('  POST /users/delete   - Delete user (spec: /specs/delete-user)');
  console.log('  GET  /specs/users-api - Combined OpenAPI spec');
});
