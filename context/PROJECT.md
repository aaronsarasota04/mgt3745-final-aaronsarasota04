# PROJECT.md
---

## Project Brief

**Problem:** Graduating computer science students cannot easily tell whether their existing skills and adjacent experience are sufficient to pursue a partially matched software or data engineering role before changing what they learn or apply for.

**Numbered success measures:**
1. The user can enter comma- or line-separated applicant skills and job requirements.
2. The system computes an exact skill match as a percentage and distinguishes exact, adjacent, and missing skills.
3. Similar skills such as Azure, AWS, and GCP receive a 50% match instead of being treated as unrelated.
4. The system displays matched and missing skills separately and preserves a clear fit summary.
5. Valid drafts survive page reloads and persist through the Worker and D1.
6. Similar job suggestions come from Gemini through the server, not browser-visible credentials.
7. Invalid input is rejected and Gemini or network failures are shown without losing entered values.
8. The browser and Worker suites run with documented commands, with failures and skips reported truthfully.

---

## 1. Candidate Problem  .

* As a CS Major in my last semester job searching, I am unsure how much to invest learning on using different tools and frameworks used by a data and software engineer. Companies hiring recent graduates are expecting them to have experience with a tech stack equivalent to someone with a few years of experience , while college curricula are yet to adapt with the updated standard.

---

## 2. Wickedness Test

* No immediate or ultimate test - Industry tools are changing very rapidly, and different companies use different tools. For example my internship used Microsoft Azure as a cloud provider, some other companies use AWS and GCP. There is a chance some new cloud provider comes out. Cloud computing was not even a thing 20 years ago.
* No exhaustively describable solution set - I can try mastering everything the job description wants ( for example for a data engineer role stuff like Databricks, Snowflake, LangChain, LangGraph, Docker, etc), but something new can come out soon and the employer can change the job description to meet industry standards, which means I will have to re learn
* The problem solver is liable for consequences - If i do not meet the company's job requirements, companies will not hire me, leaving me with no job after graduation, and it makes me liable since I am responsible for making sure I meet job requirements. It is not on the college .
* Solutions are good or bad rather than true or false - There are many sets of tools to master on your own, or even do an internship (which again is very hard to land in this job market and falls under the same umbrella as this problem) . What set tools to master depend on the specific job I am applying to, and can be a good choice or bad choice. Software tools used today are a good choice compared to legacy tools which will be considered a bad choice (however Informatica is still being used today in some places so there are some exceptions.)

**Verdict: This is a wicked problem because there is no permanent solution to the skills gap. Students must continuously adapt as technologies, employer expectations, and job requirements change.**

---

## 3. Three Framings

**Framing A (the obvious one): Students are struggling to get a job in the tech industry due to a gap in skills used by employers.**

**Framing B (stakeholder shift): Employers need people who can contribute to current projects with minimal additional training.**

**Framing C (goal shift): Students need to develop the ability to continuously learn and adapt to new technologies as employer expectations change.**

---

## 4. Commit and Justify

**Chosen framing: Framing A**

**Why: Universities generally focus on teaching foundational concepts that remain relevant for many years, rather than constantly changing their curricula to match every new tool used in industry. This can leave students with strong theoretical and foundational knowledge but less experience applying that knowledge to the specific technologies employers currently expect. I chose this framing because it directly focuses on the challenge I am experiencing as a graduating CS student: determining whether my current skills are enough to compete for jobs in an industry with constantly changing technical requirements.   **

**What this framing makes invisible: Students can learn new tools independently using the foundational knowledge they developed through their college courses. It makes the responsibility employers have to train and develop new graduates not visible.**

---

## 5. Oath Check

**The tool I already assumed: Universities should have courses for CS students which directly align with the skills employers are looking for today**

**What would have to be true for it to be justified:  Employer technology requirements would need to be relatively consistent across companies and stable enough over time that universities could reasonably design courses around them.**

---

## 6. Adequacy Sketch

> you had reached it? (Worth 10 points. Do not skip this one.)

*Good enough for now looks like getting any entry-level Software or Data Engineering position in any part of the country where I can build on my internship experience. I know I have reached it when I have an offer letter in my email inbox for an entry-level Software or Data Engineering position.*

---

## AI Use Note

*AI was used to identify and correct sentence structure and grammatical errors. I reviewed the suggested changes and verified that the final responses reflected my original ideas and reasoning.*
