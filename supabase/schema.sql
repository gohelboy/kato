-- Create katos table
-- Note: This schema is now managed by Drizzle ORM
-- Run `bun run db:push` to sync schema to database
-- Or use `bun run db:generate` and `bun run db:migrate` for migrations

CREATE TABLE IF NOT EXISTS katos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  kato_name TEXT NOT NULL,
  owner_name TEXT NOT NULL,
  contact_number TEXT NOT NULL,
  latitude DOUBLE PRECISION NOT NULL,
  longitude DOUBLE PRECISION NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_katos_created_at ON katos(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_katos_location ON katos(latitude, longitude);

-- Enable Row Level Security (RLS)
ALTER TABLE katos ENABLE ROW LEVEL SECURITY;

-- Create policy to allow all operations (adjust based on your auth needs)
-- For now, allowing all operations. You can restrict this later with authentication
CREATE POLICY "Allow all operations on katos" ON katos
  FOR ALL
  USING (true)
  WITH CHECK (true);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = TIMEZONE('utc', NOW());
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_katos_updated_at
  BEFORE UPDATE ON katos
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

