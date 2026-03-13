const express = require('express');
const { listUsers } = require('../../store');

const router = express.Router();

/**
 * GET /users - List all users
 * OpenAPI spec: ./openapi.yaml
 */
router.get('/', (_req, res) => {
  try {
    const users = listUsers();
    res.json({ users, count: users.length });
  } catch (err) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
