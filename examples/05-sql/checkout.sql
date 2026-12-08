BEGIN;
WITH reserved AS (
 UPDATE products SET stock=stock-1 WHERE id=1 AND stock>0 RETURNING id,price_paise
), new_order AS (
 INSERT INTO orders(user_id) SELECT 1 FROM reserved RETURNING id
)
INSERT INTO order_items(order_id,product_id,quantity,unit_price_paise)
SELECT new_order.id,reserved.id,1,reserved.price_paise FROM new_order CROSS JOIN reserved RETURNING *;
-- Zero rows => out of stock. A real API maps this to an appropriate conflict.
COMMIT;
SELECT u.id,count(o.id) FROM users u LEFT JOIN orders o ON o.user_id=u.id GROUP BY u.id;
EXPLAIN (ANALYZE, BUFFERS) SELECT * FROM orders WHERE user_id=1 ORDER BY created_at DESC,id DESC LIMIT 20;
