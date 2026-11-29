-- Create couple_date_ideas table for saving date night ideas
-- This migration creates the table and sets up RLS policies

-- Create the table
CREATE TABLE IF NOT EXISTS couple_date_ideas (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    couple_id UUID NOT NULL REFERENCES couples(id) ON DELETE CASCADE,
    date_idea_id TEXT NOT NULL, -- References the id from DATE_IDEAS array in lib/date-ideas.ts
    status TEXT NOT NULL DEFAULT 'saved' CHECK (status IN ('saved', 'planned', 'done', 'dismissed')),
    planned_date DATE, -- Optional date when the idea is planned for
    notes TEXT, -- Optional user notes about the idea
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(couple_id, date_idea_id) -- One saved idea per couple per date idea
);

-- Create indexes for common queries
CREATE INDEX IF NOT EXISTS idx_couple_date_ideas_couple_id ON couple_date_ideas(couple_id);
CREATE INDEX IF NOT EXISTS idx_couple_date_ideas_status ON couple_date_ideas(status);
CREATE INDEX IF NOT EXISTS idx_couple_date_ideas_created_at ON couple_date_ideas(created_at DESC);

-- Enable Row Level Security
ALTER TABLE couple_date_ideas ENABLE ROW LEVEL SECURITY;

-- Policy: Users can view saved date ideas for their own couple
CREATE POLICY "Users can view couple date ideas for their couple"
    ON couple_date_ideas
    FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM couples
            WHERE couples.id = couple_date_ideas.couple_id
            AND (couples.user1_id = auth.uid() OR couples.user2_id = auth.uid())
        )
    );

-- Policy: Users can insert date ideas for their own couple
CREATE POLICY "Users can insert couple date ideas for their couple"
    ON couple_date_ideas
    FOR INSERT
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM couples
            WHERE couples.id = couple_date_ideas.couple_id
            AND (couples.user1_id = auth.uid() OR couples.user2_id = auth.uid())
        )
    );

-- Policy: Users can update date ideas for their own couple
CREATE POLICY "Users can update couple date ideas for their couple"
    ON couple_date_ideas
    FOR UPDATE
    USING (
        EXISTS (
            SELECT 1 FROM couples
            WHERE couples.id = couple_date_ideas.couple_id
            AND (couples.user1_id = auth.uid() OR couples.user2_id = auth.uid())
        )
    );

-- Policy: Users can delete date ideas for their own couple
CREATE POLICY "Users can delete couple date ideas for their couple"
    ON couple_date_ideas
    FOR DELETE
    USING (
        EXISTS (
            SELECT 1 FROM couples
            WHERE couples.id = couple_date_ideas.couple_id
            AND (couples.user1_id = auth.uid() OR couples.user2_id = auth.uid())
        )
    );

-- Create updated_at trigger
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_couple_date_ideas_updated_at ON couple_date_ideas;
CREATE TRIGGER update_couple_date_ideas_updated_at
    BEFORE UPDATE ON couple_date_ideas
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();