const db = require('../config/database');

async function createLead(payload) {
  const { rows } = await db.query(
    `INSERT INTO leads (
      full_name,
      primary_phone,
      secondary_phone,
      email,
      source,
      budget_min,
      budget_max,
      location_preference,
      status,
      assigned_to,
      notes,
      created_by
    ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
    RETURNING *`,
    [
      payload.fullName,
      payload.primaryPhone,
      payload.secondaryPhone || null,
      payload.email || null,
      payload.source,
      payload.budgetMin || null,
      payload.budgetMax || null,
      payload.locationPreference || null,
      payload.status || 'NEW',
      payload.assignedTo || null,
      payload.notes || null,
      payload.createdBy
    ]
  );

  return rows[0];
}

async function listLeads() {
  const { rows } = await db.query(
    `SELECT l.*, u.full_name AS assigned_to_name
     FROM leads l
     LEFT JOIN users u ON u.id = l.assigned_to
     ORDER BY l.created_at DESC`
  );

  return rows;
}

module.exports = {
  createLead,
  listLeads
};
