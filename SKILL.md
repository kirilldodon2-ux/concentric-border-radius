---
name: concentric-border-radius
description: Derive and review concentric CSS border radii for tightly nested rounded UI. Use when building or refactoring rounded shells and inset children in CSS, Tailwind, React, Vue, or Astro, especially cards, dialogs, media frames, inputs, and segmented controls.
---

# Concentric Border Radius

Apply this when a child's rounded edge runs near and parallel to the shell's edge. Judge independently placed chips and avatars on their own geometry.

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

## When the simple rule needs adjustment

- **Unequal insets:** Prefer equal padding at the paired corner. If the layout must stay asymmetric, derive the horizontal and vertical radii separately from the adjacent side insets. Elliptical arcs can share a center while the curve-to-curve distance varies. Inspect the result on both axes.
- **Pills:** A pair of fully rounded horizontal capsules shares cap centers when the child is uniformly inset on all sides and both shapes are at least as wide as they are tall. Check asymmetric padding, fixed sizes and vertical capsules individually.
- **Collapsed radius:** If the inner radius reaches zero, first try a larger shell radius or a smaller inset. If a soft inner corner is intentional despite a fixed shell and inset, choose a small optical radius and check it in context.
- **Percentages and short boxes:** CSS may scale down corner radii when their sums exceed a side. Check narrow widths and short control heights before treating declared radii as the painted geometry.
- **Squircles and continuous corners:** Use the circular result as a starting point. Verify the actual painted curves and treat optical tweaks as component-specific.

## Verify the result

Check the normal and tightest sizes, including responsive padding changes. Compare the gap on both straight edges and around the arc. On media, glass, or dark surfaces, inspect clipping and antialiasing at the actual component scale. Keep established tokens and unrelated layout intact.

For a visual reference, see the [corner diagram](assets/corner-geometry.svg) and [interactive comparison](demo.html).
