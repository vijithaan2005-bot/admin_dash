const { sql, auth } = require('./_db');
module.exports = async (req, res) => {
  if (!auth(req, res)) return;
  try {
    const b = req.body || {};
    if (req.method === 'GET') return res.json(await sql`SELECT id, name, price::float AS price, stock FROM products ORDER BY id`);
    if (req.method === 'POST') {
      const r = await sql`INSERT INTO products (name, price, stock) VALUES (${String(b.name)}, ${+b.price}, ${+b.stock}) RETURNING id`;
      return res.json(r[0]);
    }
    if (req.method === 'PATCH') {
      await sql`UPDATE products SET stock = ${+b.stock} WHERE id = ${+b.id}`;
      return res.json({ ok: true });
    }
    if (req.method === 'DELETE') {
      await sql`DELETE FROM products WHERE id = ${+req.query.id}`;
      return res.json({ ok: true });
    }
    res.status(405).json({ error: 'Method not allowed' });
  } catch (e) { res.status(500).json({ error: e.message }); }
};
