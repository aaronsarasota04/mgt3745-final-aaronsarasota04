# Job Skill Comparison: Do Your Skills Match the Intended Job?


**One sentence:** This product compares your skills with a job’s requirements to help seniors pursue full-time roles and sophomores or juniors find internships and enter the job market.

**Deployed:** <https://aaronsarasota04.github.io/mgt3745-final-aaronsarasota04/>  
**Status:** Product is working now.
**Hours spent:** [DDR-001](docs/DDR-001.md) 2.75 saved; [DDR-002](docs/DDR-002.md) 3.25 saved; [DDR-003](docs/DDR-003.md) 3.75 saved; [DDR-004](docs/DDR-004.md) 6.75 saved; [DDR-005](docs/DDR-005.md) 7.5 saved; [DDR-006](docs/DDR-006.md) 3.25 saved; [DDR-007](docs/DDR-007.md) 5.65 saved; [DDR-008](docs/DDR-008.md) 4.65 saved; [DDR-009](docs/DDR-009.md) 0.9 saved. DDR sum: 38.45 hours saved, based on [docs/DDR-LOG.md](docs/DDR-LOG.md).

## See It Work

![The product in use](<docs/img/Recording 2026-11-30 192116.gif>)

## Who It Is For

The primary user is a senior Computer Science student at Georgia Tech who is deciding whether to pursue a software or data engineering role before graduation. The product is especially useful for applicants without internship experience who rely on projects and personal evidence, and for applicants with internship experience who are seeking full-time conversion. Existing job boards and rigid checklists can make a partial match look like an automatic rejection, even when projects, relevant experience, a recruiter relationship, or team hiring capacity may make an application worthwhile.

## How to Run

- Published app: [Job Match Checker](https://aaronsarasota04.github.io/mgt3745-final-aaronsarasota04/)
- Deployed: [Cloudflare Worker](https://mgt3745-hw4.arahim.workers.dev/entries)

From a fresh Codespace:

1. Run `npm install`.
2. Run the Worker code eval against the deployed Worker:

   ```sh
   API=https://mgt3745-hw4.arahim.workers.dev npm test
   ```

3. Run the full browser and Worker suite with `npm run test:unit`. The Worker tests write records to the shared D1 database and exercise the configured Gemini failure path; run them when the deployed services are available.

Deploy changes only when requested. Deployment and clean-checkout steps are documented in [docs/DEPLOY.md](docs/DEPLOY.md).

## The Record

| Artifact | Link |
|---|---|
| Problem and success measures | [context/PROJECT.md](context/PROJECT.md) |
| Users and jobs | [context/USERS.md](context/USERS.md) |
| Features (EARS rows) | [context/FEATURES.md](context/FEATURES.md) |
| Architecture and ADRs | [context/ARCHITECTURE.md](context/ARCHITECTURE.md)|
| Evals, RAT, Stakes, production verdict | [context/EVALS.md](context/EVALS.md) |
| Delegation log (9 entries) | [docs/DDR-LOG.md](docs/DDR-LOG.md) |
| Decision memo | [docs/DECISION-001.md](docs/DECISION-001.md) |
| Real-user feedback | [docs/FEEDBACK.md](docs/FEEDBACK.md) |
| Scaffold audits | [docs/AUDIT.md](docs/AUDIT.md) |
| Sourcing audit | [docs/SOURCING_AUDIT.md](docs/SOURCING_AUDIT.md) |
| Deployment notes | [docs/DEPLOY.md](docs/DEPLOY.md) |
| Self-review with Homogenization Check | [docs/SELF-REVIEW.md](docs/SELF-REVIEW.md) |

## AI Use

Bolt.new initially generated the Gemini role-suggestion UI, and GitHub Copilot assisted with implementation review and fixes across the browser app and Cloudflare Worker. Copilot also supported test, documentation, sourcing, and deployment work; Aaron Rahim made the final decisions and reviewed or verified the code and evidence recorded in [docs/DDR-LOG.md](docs/DDR-LOG.md).
