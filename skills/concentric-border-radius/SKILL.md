---
name: concentric-border-radius
description: Derive concentric border radii for nested rounded UI surfaces and place text inside them. Use when building or reviewing a rounded child inside a rounded shell, or aligning titles, copy, labels and actions in such frames, in CSS, Tailwind, React, Vue or Astro. Do not use for a single rounded element with nothing nested, or for choosing radii of standalone icons, chips and avatars.
license: MIT
metadata:
  author: Kirill Dodon
  version: "1.3.0"
  homepage: https://kirilldodon2-ux.github.io/concentric-border-radius/demo.html
---

# Concentric Border Radius

Apply this when a child's rounded edge runs near and parallel to the shell's edge. Judge independently placed chips and avatars on their own geometry.

Before changing anything, find the project's radius, spacing and border tokens and derive values from them. Do not add a parallel set of radii.

## Find the actual inset

For a circular corner with equal inset on the two adjacent sides, align the corner centers. CSS border-radius measures the outer border edge.

- **Fixed inner radius:** `R_outer = R_inner + inset`. Prefer this when the inner radius is the component token.
- **Fixed outer radius:** `R_inner = max(0, R_outer - inset)`.
- For a child filling a parent's content box, `inset = padding + parent border width`. For a child flush to the parent's inner border edge, use only the parent border width.
- If the layout uses margins, absolute positioning, or an intermediate wrapper, measure the actual distance between the two painted edges. A border on the child is already inside its outer edge. Account for it separately when matching the child's inner edge.

Avoid equal circular radii across a nonzero inset. Derive values from the actual layout tokens, and repeat the calculation at each nesting level. Keep the child's paint and clipping aligned with its derived radius, especially on transformed media or translucent surfaces. Preserve focus rings and intentional overflow.

```css
.frame {
  --r-child: 12px;
  --pad: 8px;
  --border: 1px;
  padding: var(--pad);
  border: var(--border) solid;
  border-radius: calc(var(--r-child) + var(--pad) + var(--border));
}

.frame > .surface {
  border-radius: var(--r-child);
}
```

In Tailwind, use the project's actual scale and border width. One static arbitrary-value example for Tailwind 3 and 4 is `[--r:12px] [--p:8px] [--bw:1px] p-[var(--p)] border-[length:var(--bw)] rounded-[calc(var(--r)+var(--p)+var(--bw))]` on the shell and `rounded-[var(--r)]` on the child. Keep class strings statically discoverable.

For asymmetric corners, pair logical padding with `border-start-start-radius`, `border-start-end-radius`, `border-end-start-radius`, and `border-end-end-radius`. The first position is block, the second inline. See the [RTL example](assets/corner-checks.md#logical-corners).

## When the simple rule needs adjustment

- **Unequal insets:** Prefer equal padding at the paired corner. If the layout must stay asymmetric, derive the horizontal and vertical radii separately from the adjacent side insets. Elliptical arcs can share a center while the curve-to-curve distance varies. Inspect the result on both axes.
- **Pills:** A pair of fully rounded horizontal capsules shares cap centers when the child is uniformly inset on all sides and both shapes are at least as wide as they are tall. Check asymmetric padding, fixed sizes and vertical capsules individually.
- **Collapsed radius:** If the inner radius reaches zero, first try a larger shell radius or a smaller inset. If a soft inner corner is intentional despite a fixed shell and inset, choose a small optical radius and check it in context.
- **Percentages and short boxes:** CSS may scale down corner radii when their sums exceed a side. Check narrow widths and short control heights before treating declared radii as the painted geometry.
- **Squircles and continuous corners:** Start with the circular result. Use CSS `corner-shape: squircle` or `superellipse(…)` where supported, keep `border-radius` as fallback, and check the painted curve. [Browser support](assets/corner-checks.md#native-corner-shapes)

## Place text inside the rounded surface

Treat the inset between shapes and the padding around text as separate decisions. When the task also places headings, copy, labels or actions, follow [references/TEXT.md](references/TEXT.md): one logical text rail, label centering, clearance near large corners (at least `0.293 × R` along each axis for a circular corner) and long or translated labels.

## Verify the result

Run the read-only [browser audit](assets/check-corners.js) to flag candidate mismatches between adjacent corners. Use the [audit instructions](assets/corner-checks.md#browser-audit) to scope and interpret the results. If you change the audit script, run the [browser tests](https://github.com/kirilldodon2-ux/concentric-border-radius/blob/main/tests/index.html) from the repository; the title reads PASS.

Check the normal and tightest sizes, including responsive padding changes. Compare the gap on both straight edges and around the arc. On media, glass, or dark surfaces, inspect clipping and antialiasing at the actual component scale. Keep established tokens and unrelated layout intact.

SwiftUI’s [concentric corner style](https://developer.apple.com/documentation/swiftui/edge/corner/style/concentric) applies the same inset principle to supported container shapes. In native code, prefer resolving the shape from the container rather than transferring web pixel values. Continuous corner profiles can differ from CSS circular arcs.

For a visual reference, see the [corner diagram](assets/corner-geometry.svg) and [interactive comparison](https://kirilldodon2-ux.github.io/concentric-border-radius/demo.html).
