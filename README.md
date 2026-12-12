# Concentric Border Radius

**English** · [Русский](README.ru.md) · [Română](README.ro.md)

**An Agent Skill for rounded surfaces that fit together.**

Career Lab / Project.one / [dodon.one](https://dodon.one/)

**[Try the live demo](https://kirilldodon2-ux.github.io/concentric-border-radius/demo.html)** · [Read the skill](SKILL.md) · [Inspect the geometry](assets/corner-geometry.svg)

![Concentric Border Radius. Three nested rounded layers, 64, 48 and 35 px, with coral arcs tracing corners that share one centre.](assets/cover.png)

![Side-by-side corner geometry. Equal radii move the child’s center inward. A child radius reduced by the inset shares the shell’s center.](assets/corner-geometry.svg)

A 48 px shell with 14 px of padding and a 2 px border needs a 32 px inner radius. Subtract the entire 16 px inset so the arcs share a center.

```text
R_inner = max(0, R_outer − padding − border)
48px − 14px − 2px = 32px
```

Choose the inner radius first when it is a component token, then add the padding and border to derive the shell. Repeat per level. A control at 8 px inside an 8 px padded, 1 px bordered panel gives a 17 px panel. A shell with 12 px padding and a 1 px border around that panel gives a 30 px shell.

## Text inside the frame

Use one logical alignment rail for headings, copy, and actions. Set text padding independently of the inset between surfaces. Check long copy, RTL layouts, and large corners. The [skill](SKILL.md#place-text-inside-the-rounded-surface) includes a geometric clearance check for circular corners.

SwiftUI exposes a [concentric corner style](https://developer.apple.com/documentation/swiftui/edge/corner/style/concentric) that uses the same inset principle.

## Try it

[Try the live demo](https://kirilldodon2-ux.github.io/concentric-border-radius/demo.html) on GitHub Pages. For offline use, open `demo.html` in a browser from a local checkout. Adjust the frame size, outer radius, padding, and border. The corner diagrams show how the gap changes along the straight edge and around the arc. Turn on **Show text layout** to type your own heading, body copy, and action label. Both cards update as you type. Adjust **Text padding** to compare the actual inset with the geometric minimum. The demo has no dependencies or build step.

## Review a component

Run the [read-only browser audit](assets/corner-checks.md#browser-audit) or try the [evaluation prompts](assets/evals.md): four that should use the skill and three that should not. The audit has its own [browser tests](tests/index.html); serve the repository root locally and open `tests/`. The [logical corners example](assets/corner-checks.md#logical-corners) shows how the larger corners mirror in RTL.

## Install

Install the pinned release into the project's skills folder from the repository root:

```sh
mkdir -p .agents/skills
git clone --branch v1.2.0 --depth 1 \
  https://github.com/kirilldodon2-ux/concentric-border-radius.git \
  .agents/skills/concentric-border-radius
```

Or copy this whole folder to the skills directory configured in your agent. The folder name is `concentric-border-radius`. Use the client's repository or user scope according to where you want it available. Codex, Claude Code, Cursor, Gemini CLI, GitHub Copilot and Windsurf may differ in discovery path and version support. The skill uses the [Agent Skills format](https://agentskills.io/specification).

For a repository with the canonical copy in `.agents/skills/` and a Claude client that reads `.claude/skills/`, run from the repository root:

```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/concentric-border-radius .claude/skills/concentric-border-radius
```

For project rules in `AGENTS.md` or `CLAUDE.md`:

> Use the concentric-border-radius skill when styling or reviewing tightly nested rounded surfaces. For uniform insets, derive the inner radius from the outer radius, padding, and parent border width.

## License

[MIT](LICENSE) for the skill, scripts, demo and documentation. See [assets/README.md](assets/README.md) for the cover images.

## References

[CSS corner shaping and overlap rules](https://www.w3.org/TR/css-backgrounds-3/#corner-shaping) · [Tailwind border-radius utilities](https://tailwindcss.com/docs/border-radius)
