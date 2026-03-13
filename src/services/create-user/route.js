const express = require('express');
const { createUser } = require('../../store');

const router = express.Router();

/**
 * POST /users - Create a new user
 * OpenAPI spec: ./openapi.yaml
 */
router.post('/', (req, res) => {
  try {
    const { name, email } = req.body || {};
    if (!name || !email) {
      return res.status(400).json({
        error: 'Validation failed',
        message: 'name and email are required',
      });
    }
    const id = `user_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
    const user = createUser(id, { name, email });
    res.status(201).json(user);
  } catch (err) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
