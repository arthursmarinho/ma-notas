-- Add unique email to User (required for register + login-by-email).

ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "email" TEXT;

UPDATE "User"
SET "email" = 'user_' || "id"::text || '@legacy.local'
WHERE "email" IS NULL;

ALTER TABLE "User" ALTER COLUMN "email" SET NOT NULL;

CREATE UNIQUE INDEX IF NOT EXISTS "User_email_key" ON "User"("email");
