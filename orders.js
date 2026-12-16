const { sql, auth } = require('./_db');
const STATUSES = ['Pending', 'Shipped', 'Delivered', 'Cancelled'];
module.exports = async (req, res) => {
  if (!auth(req, res)) return;
  try {
    if (req.method === 'GET') {
      return res.json(await sql`SELECT id, customer, item, qty, total::float AS total, status, to_char(created_at, 'YYYY-MM-DD') AS date FROM orders ORDER BY id DESC`);
    }
    if (req.method === 'PATCH') {
      const b = req.body || {};
      if (!STATUSES.includes(b.status)) return res.status(400).json({ error: 'Invalid status' });
      await sql`UPDATE orders SET status = ${b.status} WHERE id = ${+b.id}`;
      return res.json({ ok: true });
    }
    res.status(405).json({ error: 'Method not allowed' });
  } catch (e) { res.status(500).json({ error: e.message }); }
};
