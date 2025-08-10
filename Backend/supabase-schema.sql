-- Luxe Threads Database Schema for Supabase
-- Run this SQL in your Supabase SQL Editor

-- Create usuarios table
CREATE TABLE IF NOT EXISTS usuarios (
  id BIGSERIAL PRIMARY KEY,
  full_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE,
  numero VARCHAR(20),
  direccion TEXT,
  preferencia_estilo VARCHAR(100),
  preferencia_color VARCHAR(100),
  preferencia_marca VARCHAR(100),
  medida_1 DECIMAL(10,2),
  medida_2 DECIMAL(10,2),
  medida_3 DECIMAL(10,2),
  medida_4 DECIMAL(10,2),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE usuarios ENABLE ROW LEVEL SECURITY;

-- Create policy to allow read access for authenticated users
CREATE POLICY "Allow read access for authenticated users" ON usuarios
  FOR SELECT USING (auth.role() = 'authenticated');

-- Create policy to allow insert for authenticated users
CREATE POLICY "Allow insert for authenticated users" ON usuarios
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

-- Create policy to allow update for authenticated users
CREATE POLICY "Allow update for authenticated users" ON usuarios
  FOR UPDATE USING (auth.role() = 'authenticated');

-- Optional: Create policy to allow anonymous access (if needed)
-- CREATE POLICY "Allow anonymous access" ON usuarios
--   FOR ALL USING (true);

-- Create updated_at trigger
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_usuarios_updated_at BEFORE UPDATE
    ON usuarios FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
