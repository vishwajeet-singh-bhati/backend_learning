CREATE TABLE demo_orders(id text PRIMARY KEY, state text NOT NULL);
CREATE TABLE demo_outbox(id text PRIMARY KEY, payload jsonb NOT NULL, published_at timestamptz);
CREATE TABLE demo_processed_events(id text PRIMARY KEY);
CREATE TABLE demo_notifications(event_id text PRIMARY KEY, message text NOT NULL);
BEGIN;
INSERT INTO demo_orders VALUES ('o1','created');
INSERT INTO demo_outbox(id,payload) VALUES ('e1','{"orderId":"o1","type":"order.created"}');
COMMIT;
-- Relay publishes e1 and records confirmation separately; duplicates are possible.
BEGIN;
WITH accepted AS (INSERT INTO demo_processed_events VALUES ('e1') ON CONFLICT DO NOTHING RETURNING id)
INSERT INTO demo_notifications SELECT id,'Order created' FROM accepted;
COMMIT;
-- Repeat the second transaction: zero notifications are inserted.
