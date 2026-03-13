const express = require('express');
const { deleteUser, getUser } = require('../../store');

const router = express.Router();

/**
 * POST /users/delete - Delete a user by ID (via POST as requested)
 * OpenAPI spec: ./openapi.yaml
 */
router.post('/', (req, res) => {
  try {
    const { id } = req.body || {};
    if (!id) {
      return res.status(400).json({
        error: 'Validation failed',
        message: 'id is required in request body',
      });
    }
    if (!getUser(id)) {
      return res.status(404).json({
        error: 'Not found',
        message: `User with id "${id}" not found`,
      });
    }
    deleteUser(id);
    res.status(200).json({ success: true, message: 'User deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
