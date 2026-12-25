<!-- @reference @auaust/engrenage/metalbrain/shared/handoffs.md -->

# Resume prompts and handoffs

Transfer texts the main session writes for whoever resumes its work (Writing › Transfer texts).

- **Resume prompt**, a message letting an agent, new or continuing after a compaction, resume the work as it stands: a chat reply in a Markdown code block, which the user pastes, any reference to them in the third person, opening `/<skill> <verb> <gist>`, with the skill the user named, else the session's, and a verb naming what that agent does next; then the decisions, open points, pointers to sources, the facts and leads only the session holds, and the approach and steps it settled; never reflection. Facts you hold may go in `.ai/handoffs/<topic>.md`, the message pointing to it, only when you can name what that file gains over the message alone.
- **Handoff**, deferring open work once the user considers the session's goal reached: a resume prompt's pointers, facts and leads in `.ai/handoffs/<topic>.md`, unless the user asks for it in chat. In place of approach and steps, each finding: handled, as a gist and where it lives; open, with the work it needs. Split on request into `<topic>-<role>.md` files, one per role holding work and one for what fits none.

<!-- @end -->
