CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  price NUMERIC(10,2) NOT NULL,
  stock INT NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS orders (
  id SERIAL PRIMARY KEY,
  customer TEXT NOT NULL,
  item TEXT NOT NULL,
  qty INT NOT NULL,
  total NUMERIC(10,2) NOT NULL,
  status TEXT NOT NULL DEFAULT 'Pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
INSERT INTO products (name, price, stock) VALUES
  ('Ceramic mug', 14, 42), ('Linen tote bag', 22, 8), ('Soy candle', 18, 3), ('Notebook, A5', 9, 60);
INSERT INTO orders (customer, item, qty, total, status, created_at) VALUES
  ('Asha Rao','Ceramic mug',2,28,'Delivered','2026-12-10'),
  ('Ben Carter','Soy candle',1,18,'Shipped','2026-12-12'),
  ('Chen Wei','Linen tote bag',3,66,'Pending','2026-12-14'),
  ('Asha Rao','Notebook, A5',5,45,'Pending','2026-12-15'),
  ('Dina Park','Ceramic mug',1,14,'Cancelled','2026-12-15');
