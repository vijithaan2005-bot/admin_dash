const { neon } = require('@neondatabase/serverless');
const sql = neon(process.env.DATABASE_URL);
function auth(req, res) {
  if (!process.env.ADMIN_PASSWORD || req.headers['x-admin-key'] !== process.env.ADMIN_PASSWORD) {
    res.status(401).json({ error: 'Wrong password' });
    return false;
  }
  return true;
}
module.exports = { sql, auth };
