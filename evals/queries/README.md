# Metric queries

Put each decision metric here as a query or script anyone can rerun, named for the metric (for example paid-within-30.sql).
Link it from docs/DECISION-001.md and context/EVALS.md.

## Gemini proxy usefulness

Use the Python standard-library runner to create the SQLite database and table, record each response, and print the metric. No `sqlite3` command-line installation is required:

```sh
python3 evals/queries/run-gemini-usefulness.py
python3 evals/queries/run-gemini-usefulness.py P1 yes
python3 evals/queries/run-gemini-usefulness.py P2 no
python3 evals/queries/run-gemini-usefulness.py P3 yes
python3 evals/queries/run-gemini-usefulness.py
```

Use `yes` if a user would research at least one suggested role and `no` otherwise. The database is saved at `evals/queries/gemini-usefulness.db`. A result of `MEETS THRESHOLD` means at least two of the three users answered yes. Rerunning a participant's command updates their previous response.
