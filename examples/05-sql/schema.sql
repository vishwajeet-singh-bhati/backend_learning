CREATE TABLE users (id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY, email text UNIQUE NOT NULL);
CREATE TABLE products (id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY, name text NOT NULL, price_paise bigint NOT NULL CHECK(price_paise>=0), stock integer NOT NULL CHECK(stock>=0));
CREATE TABLE orders (id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY, user_id bigint NOT NULL REFERENCES users(id), created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE order_items (order_id bigint REFERENCES orders(id), product_id bigint REFERENCES products(id), quantity integer NOT NULL CHECK(quantity>0), unit_price_paise bigint NOT NULL CHECK(unit_price_paise>=0), PRIMARY KEY(order_id,product_id));
CREATE INDEX orders_user_time ON orders(user_id,created_at DESC,id DESC);
CREATE INDEX order_items_product ON order_items(product_id);
INSERT INTO users(email) VALUES ('demo@example.invalid');
INSERT INTO products(name,price_paise,stock) VALUES ('Notebook',15000,1),('Pen',1000,5);
