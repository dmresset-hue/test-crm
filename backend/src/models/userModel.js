const db = require('../config/database');

const TABLE_COLUMNS = `
  id,
  full_name,
  email,
  password_hash,
  role,
  phone,
  is_active,
  created_at,
  updated_at
`;

async function findByEmail(email) {
  const { rows } = await db.query(
    `SELECT ${TABLE_COLUMNS} FROM users WHERE email = $1 LIMIT 1`,
    [email]
  );
  return rows[0] || null;
}

async function findById(id) {
  const { rows } = await db.query(
    `SELECT ${TABLE_COLUMNS} FROM users WHERE id = $1 LIMIT 1`,
    [id]
  );
  return rows[0] || null;
}

async function create(user) {
  const { rows } = await db.query(
    `INSERT INTO users (full_name, email, password_hash, role, phone)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING ${TABLE_COLUMNS}`,
    [user.fullName, user.email, user.passwordHash, user.role, user.phone || null]
  );

  return rows[0];
}

module.exports = {
  findByEmail,
  findById,
  create
};
