# Concentric Border Radius, notes for agents

**Using it in a project:** read [skills/concentric-border-radius/SKILL.md](skills/concentric-border-radius/SKILL.md) and follow it. It is plain Markdown, so it works without skill or plugin support.

**Changing this repository:**

- `skills/concentric-border-radius/` is what people install. Keep it small and self-contained: no relative links to files outside it.
- Everything else is the demo, the tests and pictures for the README. Keep their addresses: other pages link to them.
- No build step and no runtime dependencies.
- Serve the repository root and open `/tests/` after every change to the audit script. The title reads PASS when all pass.
- The version lives in `SKILL.md`, `.claude-plugin/` and `.codex-plugin/`. Change all of them together.
