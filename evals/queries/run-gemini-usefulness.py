import argparse
import sqlite3
from pathlib import Path


QUERY_FILE = Path(__file__).with_name("gemini-usefulness.sql")
DATABASE_FILE = Path(__file__).with_name("gemini-usefulness.db")


def load_statements():
    statements = []
    current_statement = ""

    for line in QUERY_FILE.read_text(encoding="utf-8").splitlines(keepends=True):
        current_statement += line
        if sqlite3.complete_statement(current_statement):
            statement = current_statement.strip()
            if statement:
                statements.append(statement)
            current_statement = ""

    if current_statement.strip():
        raise ValueError(f"Incomplete SQL statement in {QUERY_FILE}")
    if len(statements) != 2:
        raise ValueError(f"Expected table creation and metric query in {QUERY_FILE}")
    return statements


def main():
    parser = argparse.ArgumentParser(
        description="Record a Gemini usefulness response or print the current metric."
    )
    parser.add_argument("participant_id", nargs="?", choices=("P1", "P2", "P3"))
    parser.add_argument("response", nargs="?", choices=("yes", "no"))
    args = parser.parse_args()

    if (args.participant_id is None) != (args.response is None):
        parser.error("provide both participant_id and response, or neither")

    create_table, metric_query = load_statements()

    with sqlite3.connect(DATABASE_FILE) as connection:
        connection.execute(create_table)
        if args.participant_id is not None:
            connection.execute(
                """
                INSERT INTO gemini_usefulness_responses
                    (participant_id, would_research_role)
                VALUES (?, ?)
                ON CONFLICT(participant_id) DO UPDATE SET
                    would_research_role = excluded.would_research_role
                """,
                (args.participant_id, int(args.response == "yes")),
            )

        result = connection.execute(metric_query).fetchone()

    print(f"Participants: {result[0]}/3")
    print(f"Yes responses: {result[1]}")
    print(f"Responses remaining: {result[2]}")
    print(f"Result: {result[3]}")


if __name__ == "__main__":
    main()
