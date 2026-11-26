CREATE TABLE IF NOT EXISTS gemini_usefulness_responses (
  participant_id TEXT PRIMARY KEY CHECK (participant_id IN ('P1', 'P2', 'P3')),
  would_research_role INTEGER NOT NULL CHECK (would_research_role IN (0, 1))
);

WITH tally AS (
  SELECT
    COUNT(*) AS participants,
    COALESCE(SUM(would_research_role), 0) AS positive_responses
  FROM gemini_usefulness_responses
)
SELECT
  participants,
  positive_responses,
  MAX(3 - participants, 0) AS responses_remaining,
  CASE
    WHEN participants < 3 THEN 'INCOMPLETE'
    WHEN positive_responses >= 2 THEN 'MEETS THRESHOLD'
    ELSE 'BELOW THRESHOLD'
  END AS result
FROM tally;
