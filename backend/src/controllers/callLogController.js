const db = require('../config/database');

async function createCallLog(req, res) {
  const { leadId, outcome, callDirection, durationSeconds, notes, nextFollowUpAt } = req.body;

  const { rows } = await db.query(
    `INSERT INTO call_logs (lead_id, user_id, outcome, call_direction, duration_seconds, notes, next_follow_up_at)
     VALUES ($1,$2,$3,$4,$5,$6,$7)
     RETURNING *`,
    [leadId, req.user.sub, outcome, callDirection, durationSeconds, notes || null, nextFollowUpAt || null]
  );

  res.status(201).json({ data: rows[0] });
}

module.exports = {
  createCallLog
};
