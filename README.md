# Concentric Border Radius

**English** · [Русский](README.ru.md) · [Română](README.ro.md)

**Rounded surfaces that fit together.** A skill for Claude Code, Codex, Cursor, Antigravity, Copilot, Gemini CLI and other AI agents.

Career Lab / Project.one / [dodon.one](https://dodon.one/)

**[Try the live demo](https://kirilldodon2-ux.github.io/concentric-border-radius/demo.html)** · [Read the skill](skills/concentric-border-radius/SKILL.md) · [Inspect the geometry](skills/concentric-border-radius/assets/corner-geometry.svg)

![Concentric Border Radius. Three nested rounded layers, 64, 48 and 35 px, with coral arcs tracing corners that share one centre.](assets/cover.png)

![Side-by-side corner geometry. Equal radii move the child’s center inward. A child radius reduced by the inset shares the shell’s center.](skills/concentric-border-radius/assets/corner-geometry.svg)

## Install

```sh
npx skills add kirilldodon2-ux/concentric-border-radius
```

It needs Node 22 and asks which of your agents should get the skill. Then ask your agent:

> Check the nested rounded corners on this page and fix the ones that do not share a centre.

> Build this card with a rounded image inside a rounded frame. Derive the radii from our tokens.

<details>
<summary>Install without npx: Claude Code plugin, by hand, local models</summary>

**Claude Code plugin**

```
/plugin marketplace add kirilldodon2-ux/concentric-border-radius
/plugin install concentric-border-radius@concentric-border-radius
```

**By hand.** Copy the [skills/concentric-border-radius](skills/concentric-border-radius) folder into your project:

| Agent | Where |
| --- | --- |
| Claude Code | `.claude/skills/concentric-border-radius/` |
| Codex | `.agents/skills/concentric-border-radius/` |
| Cursor | `.agents/skills/concentric-border-radius/` or `.cursor/skills/concentric-border-radius/` |
| Antigravity, GitHub Copilot, Gemini CLI, OpenCode, Windsurf | `.agents/skills/concentric-border-radius/` |
| Claude app | add `concentric-border-radius.zip` from the [latest release](https://github.com/kirilldodon2-ux/concentric-border-radius/releases/latest) in the skills settings |
| Other agents with skills | the folder named in their documentation |
| Local models and anything else | anywhere, then say "Read concentric-border-radius/SKILL.md and follow it" |

</details>

## The rule

A 48 px shell with 14 px of padding and a 2 px border needs a 32 px inner radius. Subtract the entire 16 px inset so the arcs share a center.

```text
R_inner = max(0, R_outer − padding − border)
48px − 14px − 2px = 32px
```

Choose the inner radius first when it is a component token, then add the padding and border to derive the shell. Repeat per level. A control at 8 px inside an 8 px padded, 1 px bordered panel gives a 17 px panel. A shell with 12 px padding and a 1 px border around that panel gives a 30 px shell.

## Text inside the frame

Use one logical alignment rail for headings, copy, and actions. Set text padding independently of the inset between surfaces. Check long copy, RTL layouts, and large corners. The [skill](skills/concentric-border-radius/SKILL.md#place-text-inside-the-rounded-surface) includes a geometric clearance check for circular corners.

SwiftUI exposes a [concentric corner style](https://developer.apple.com/documentation/swiftui/edge/corner/style/concentric) that uses the same inset principle.

## Try it

[Try the live demo](https://kirilldodon2-ux.github.io/concentric-border-radius/demo.html) on GitHub Pages. For offline use, open `demo.html` in a browser from a local checkout. Adjust the frame size, outer radius, padding, and border. The corner diagrams show how the gap changes along the straight edge and around the arc. Turn on **Show text layout** to type your own heading, body copy, and action label. Both cards update as you type. Adjust **Text padding** to compare the actual inset with the geometric minimum. The demo has no dependencies or build step.

## Review a component

Run the [read-only browser audit](skills/concentric-border-radius/assets/corner-checks.md#browser-audit) or try the [evaluation prompts](assets/evals.md): four that should use the skill and three that should not. The audit has its own [browser tests](tests/index.html); serve the repository root locally and open `tests/`. The [logical corners example](skills/concentric-border-radius/assets/corner-checks.md#logical-corners) shows how the larger corners mirror in RTL.

## Project rules

For project rules in `AGENTS.md` or `CLAUDE.md`:

> Use the concentric-border-radius skill when styling or reviewing tightly nested rounded surfaces. For uniform insets, derive the inner radius from the outer radius, padding, and parent border width.

## License

[MIT](LICENSE) for the skill, scripts, demo and documentation. See [assets/README.md](assets/README.md) for the cover images.

## References

[CSS corner shaping and overlap rules](https://www.w3.org/TR/css-backgrounds-3/#corner-shaping) · [Tailwind border-radius utilities](https://tailwindcss.com/docs/border-radius)
