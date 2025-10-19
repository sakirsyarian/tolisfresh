-- CreateTable
CREATE TABLE IF NOT EXISTS "WaitlistSignup" (
    "id" TEXT PRIMARY KEY,
    "email" TEXT NOT NULL UNIQUE,
    "name" TEXT,
    "businessName" TEXT,
    "category" TEXT,
    "chatsPerDay" INTEGER,
    "whatsapp" TEXT,
    "notes" TEXT,
    "consent" BOOLEAN NOT NULL DEFAULT true,
    "utmSource" TEXT,
    "utmMedium" TEXT,
    "utmCampaign" TEXT,
    "referrer" TEXT,
    "ip" TEXT,
    "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Trigger to auto-update updatedAt (Postgres)
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_proc WHERE proname = 'set_current_timestamp_updated_at') THEN
        CREATE OR REPLACE FUNCTION set_current_timestamp_updated_at()
        RETURNS TRIGGER AS $$
        BEGIN
            NEW."updatedAt" = NOW();
            RETURN NEW;
        END;
        $$ LANGUAGE plpgsql;
    END IF;
END $$;

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_trigger WHERE tgname = 'trigger_set_timestamp_waitlist'
    ) THEN
        CREATE TRIGGER "trigger_set_timestamp_waitlist"
        BEFORE UPDATE ON "WaitlistSignup"
        FOR EACH ROW
        EXECUTE FUNCTION set_current_timestamp_updated_at();
    END IF;
END $$;
