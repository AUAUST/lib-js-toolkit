<!-- @reference @auaust/metalbrain/shared/handoffs.md -->

# Resume prompts, compaction notes and handoffs

Transfer texts the main session writes for whoever resumes its work (Writing › Transfer texts), told apart by what that reader already holds.

- **Resume prompt**, for a new session, holding nothing of this one: a chat reply in a Markdown code block, which the user pastes, any reference to them in the third person, opening `/<skill> <verb> <gist>`, with the skill the user named, else the session's, and a verb naming what that agent does next. Facts you hold may go in `.ai/handoffs/<topic>.md`, the message pointing to it, only when you can name what that file gains over the message alone.
- **Compaction note**, for this session once the user says they will compact it, whatever they call the text: your last reply, which the compaction keeps whole beside your instructions, your skill and a summary of the state, next steps and running agents. The summary drops what you read and thins premises, exact values and small steps: write only those the next steps need, or that none are. The user pastes nothing back: no command, no code block.
- **Handoff**, deferring open work once the user considers the session's goal reached, in `.ai/handoffs/<topic>.md` unless the user asks for it in chat: each finding, handled, as a gist and where it lives, or open, with the work it needs. Split on request into `<topic>-<role>.md` files, one per role holding work and one for what fits none.

<!-- @end -->
