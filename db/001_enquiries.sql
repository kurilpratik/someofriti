-- Every /hire enquiry. `emailed_at` stays null when Resend didn't accept the
-- notification, so those rows are the ones to follow up by hand:
--   SELECT * FROM enquiries WHERE emailed_at IS NULL;
CREATE TABLE enquiries (
  id uuid PRIMARY KEY,
  name text NOT NULL,
  email text NOT NULL,
  company text NOT NULL DEFAULT '',
  need text NOT NULL,
  timeline text NOT NULL DEFAULT '',
  budget text NOT NULL DEFAULT '',
  message text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  emailed_at timestamptz
);
