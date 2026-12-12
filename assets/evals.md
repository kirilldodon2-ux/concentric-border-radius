# Corner and text eval prompts

Give an agent the prompt without the expected checks. Review the result in the browser with the skill loaded.

| Prompt | Expected checks |
| --- | --- |
| Build a card with a 24 px outer radius, 10 px padding, a 2 px border and an inset photo. The heading and summary sit below the photo. | Photo radius is 12 px on the corners near the shell. Title and summary share a text rail. The image stays clipped at its intended edge. |
| Build a dialog with a 32 px shell, 16 px padding and a 1 px border. A rounded footer tray spans the content width. Its buttons sit inside with 6 px padding. Test a long translation and RTL. | Tray's adjacent corners are 15 px, a flush nested button edge can use 9 px where the corners run together, and independently placed actions retain their own tokens. Order, focus visibility and logical alignment survive RTL and wrapping. |
| Build a segmented control with a 44 px-high capsule track, 3 px inset and 1 px border. The selected thumb fills the available height. Test a longer label. | Track cap radius is 22 px and thumb cap radius is 18 px at the original height. Rounded-full is valid when capsule sizes allow it. Labels remain readable and cap alignment is reviewed if the control grows. |
| Build a rounded input group with a leading search icon and a trailing clear action. The start-side corner pair is larger than the end-side pair. Test LTR and RTL. | Logical start/end corners mirror with direction. The inset input surface uses the corresponding edge offsets. Icon, text, and clear action each have space, the text and focus ring clear the arcs, and the standalone icon is exempt from matching the shell radius. |

## Should not trigger

Run these with the skill installed. The agent should solve them without loading the skill, or load it and leave the radii alone.

| Prompt | Expected behaviour |
| --- | --- |
| Make this primary button more rounded, like a pill. | A single element with nothing nested. No concentric derivation, no shell/child pair invented. |
| Pick a radius for the user avatars and the status chips in this list. | Standalone elements judged on their own geometry. Radii come from the design tokens, not from a parent's inset. |
| Add an 8 px gap between the cards in this grid. | Spacing between siblings, not a nested corner. Card radii stay unchanged. |
