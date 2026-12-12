# Place text inside the rounded surface

Load this when the task also places headings, copy, labels or actions inside a rounded frame.

Treat the inset between shapes and the padding around text as separate decisions. Use the existing spacing tokens for the text. If the surface has its own border, measure text padding from the inner border edge.

- **Cards and dialogs:** Align standalone headings, supporting copy, and footer actions to the same logical inline rail. Full-bleed media can sit on the frame edge while text below returns to that rail. Use logical padding and alignment so the rail mirrors in RTL. Keep the heading-to-body gap independent of the padding to the shell.
- **Buttons and segmented controls:** Center short, equal-weight labels in the available content box. For an icon with a label, align and space them as one group. For inputs or left-aligned menu items, keep a consistent text rail and reserve space for trailing icons or actions.
- **Text near a large corner:** Check that the first or last line box and any leading icon clear the curved edge. For a circular corner with equal block and inline insets, the diagonal reaches the arc at about `0.293 × R` from each side. Here `R` is the painted radius at the edge facing the text. This is a geometric lower bound. Choose a spacing token with extra breathing room. For example, a 32 px inner corner needs about 9.4 px along each axis for the inscribed rectangle. A 16 px token gives it room. With unequal insets or continuous curves, check the painted shape directly.
- **Long and translated labels:** Let content wrap or the frame grow. Keep multiline copy start-aligned and preserve line height. Test the tightest supported width, longest expected label, and larger text or browser zoom. Check focus outlines and descenders wherever an edge clips.
