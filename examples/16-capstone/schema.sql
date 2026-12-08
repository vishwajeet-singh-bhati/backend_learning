CREATE TABLE sentinel_users(id uuid PRIMARY KEY, role text NOT NULL CHECK(role IN ('member','admin')));
CREATE TABLE sentinel_devices(id uuid PRIMARY KEY, owner_id uuid NOT NULL REFERENCES sentinel_users(id), revoked_at timestamptz);
CREATE TABLE sentinel_events(id uuid PRIMARY KEY, device_id uuid NOT NULL REFERENCES sentinel_devices(id), external_id uuid NOT NULL, type text NOT NULL, score double precision NOT NULL CHECK(score BETWEEN 0 AND 1), occurred_at timestamptz NOT NULL, received_at timestamptz NOT NULL DEFAULT now(), UNIQUE(device_id,external_id));
CREATE INDEX sentinel_events_device_time ON sentinel_events(device_id,received_at DESC,id DESC);
CREATE TABLE sentinel_alerts(id uuid PRIMARY KEY,event_id uuid NOT NULL REFERENCES sentinel_events(id),classifier_version text NOT NULL,severity text NOT NULL,status text NOT NULL DEFAULT 'new',UNIQUE(event_id,classifier_version));
CREATE TABLE sentinel_outbox(id uuid PRIMARY KEY,event_id uuid NOT NULL REFERENCES sentinel_events(id),payload jsonb NOT NULL,published_at timestamptz);
CREATE TABLE sentinel_processed(consumer text,event_id uuid,PRIMARY KEY(consumer,event_id));
CREATE TABLE sentinel_audit(id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,actor text NOT NULL,action text NOT NULL,resource text NOT NULL,outcome text NOT NULL,created_at timestamptz NOT NULL DEFAULT now());
