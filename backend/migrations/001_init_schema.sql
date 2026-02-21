CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TYPE user_role AS ENUM ('ADMIN', 'SALES', 'TELECALLER');
CREATE TYPE lead_source AS ENUM ('FACEBOOK', 'WHATSAPP', 'CALL');
CREATE TYPE lead_status AS ENUM (
  'NEW',
  'CONTACTED',
  'SITE_VISIT_SCHEDULED',
  'NEGOTIATION',
  'WON',
  'LOST'
);
CREATE TYPE call_outcome AS ENUM ('CONNECTED', 'NO_ANSWER', 'BUSY', 'NOT_INTERESTED', 'CALL_BACK');
CREATE TYPE call_direction AS ENUM ('INBOUND', 'OUTBOUND');
CREATE TYPE follow_up_channel AS ENUM ('CALL', 'WHATSAPP', 'EMAIL', 'SITE_VISIT');
CREATE TYPE follow_up_status AS ENUM ('PENDING', 'COMPLETED', 'MISSED', 'CANCELLED');
CREATE TYPE follow_up_priority AS ENUM ('LOW', 'MEDIUM', 'HIGH');

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role user_role NOT NULL,
  phone VARCHAR(20),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name VARCHAR(120) NOT NULL,
  primary_phone VARCHAR(20) NOT NULL,
  secondary_phone VARCHAR(20),
  email VARCHAR(150),
  source lead_source NOT NULL,
  budget_min BIGINT,
  budget_max BIGINT,
  location_preference VARCHAR(255),
  status lead_status NOT NULL DEFAULT 'NEW',
  assigned_to UUID REFERENCES users(id) ON DELETE SET NULL,
  notes TEXT,
  last_contacted_at TIMESTAMPTZ,
  created_by UUID NOT NULL REFERENCES users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE call_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id UUID NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id),
  outcome call_outcome NOT NULL,
  call_direction call_direction NOT NULL,
  duration_seconds INTEGER NOT NULL CHECK (duration_seconds >= 0),
  notes TEXT,
  next_follow_up_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE follow_ups (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id UUID NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  assigned_to UUID NOT NULL REFERENCES users(id),
  due_at TIMESTAMPTZ NOT NULL,
  channel follow_up_channel NOT NULL,
  status follow_up_status NOT NULL DEFAULT 'PENDING',
  notes TEXT,
  priority follow_up_priority NOT NULL DEFAULT 'MEDIUM',
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_leads_assigned_to_status ON leads(assigned_to, status);
CREATE INDEX idx_leads_source_created_at ON leads(source, created_at DESC);
CREATE INDEX idx_call_logs_lead_created_at ON call_logs(lead_id, created_at DESC);
CREATE INDEX idx_follow_ups_assigned_due ON follow_ups(assigned_to, due_at) WHERE status = 'PENDING';

CREATE OR REPLACE FUNCTION update_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER users_set_updated_at
BEFORE UPDATE ON users
FOR EACH ROW EXECUTE FUNCTION update_timestamp();

CREATE TRIGGER leads_set_updated_at
BEFORE UPDATE ON leads
FOR EACH ROW EXECUTE FUNCTION update_timestamp();

CREATE TRIGGER follow_ups_set_updated_at
BEFORE UPDATE ON follow_ups
FOR EACH ROW EXECUTE FUNCTION update_timestamp();
