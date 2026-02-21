const db = require('../config/database');

async function createFollowUp(req, res) {
  const { leadId, dueAt, channel, notes, priority } = req.body;

  const { rows } = await db.query(
    `INSERT INTO follow_ups (lead_id, assigned_to, due_at, channel, notes, priority)
     VALUES ($1,$2,$3,$4,$5,$6)
     RETURNING *`,
    [leadId, req.user.sub, dueAt, channel, notes || null, priority]
  );

  res.status(201).json({ data: rows[0] });
}

async function listPending(req, res) {
  const { rows } = await db.query(
    `SELECT f.*, l.full_name AS lead_name
     FROM follow_ups f
     INNER JOIN leads l ON l.id = f.lead_id
     WHERE f.status = 'PENDING' AND f.assigned_to = $1
     ORDER BY f.due_at ASC`,
    [req.user.sub]
  );

  res.status(200).json({ data: rows });
}

module.exports = {
  createFollowUp,
  listPending
};
