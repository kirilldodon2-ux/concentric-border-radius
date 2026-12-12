# Corner checks

## Logical corners

The first position in each property is block start/end. The second is inline start/end. Use the same logical longhands on the shell and child. In horizontal text, the stronger inline-start corners move from left to right with `dir="rtl"`.

```css
.frame {
  --inset: 10px;
  --start: 24px;
  --end: 16px;
  padding: 8px;
  border: 2px solid;
  border-start-start-radius: var(--start);
  border-start-end-radius: var(--end);
  border-end-start-radius: var(--start);
  border-end-end-radius: var(--end);
}
.frame > .surface {
  border-start-start-radius: max(0px, calc(var(--start) - var(--inset)));
  border-start-end-radius: max(0px, calc(var(--end) - var(--inset)));
  border-end-start-radius: max(0px, calc(var(--start) - var(--inset)));
  border-end-end-radius: max(0px, calc(var(--end) - var(--inset)));
}
```

With a child filling the content box, the inner radii are 14 px at inline start and 6 px at inline end. Keep any physical shorthand earlier in the cascade so it does not overwrite the logical values. [CSS Logical Properties](https://drafts.csswg.org/css-logical/#border-radius-properties)

## Browser audit

Paste [check-corners.js](check-corners.js) into DevTools on the page under review. The script returns and prints candidate mismatches with selectors, physical corner, measured inset, and expected and actual used radii in CSS pixels. To limit scope, replace the final `document` argument with the section element. The default tolerance is 1 px.

The check reads rendered border-box positions and compares adjacent parent and child elements. It resolves percentage radii, accounts for CSS overlap scaling, and uses the resolved physical corners so logical properties work in RTL. It considers only nearby edges and can't infer intent, so review findings such as deliberately independent controls. Inline fragments, unsupported radius expressions, non-round corner shapes, and scaled or rotated boxes are outside its scope. It doesn't cross shadow roots or iframes, or infer edges drawn by clip paths, masks, pseudos or shadows. Check those by eye. The script does not change the page or use the network.

## Native corner shapes

Status as recorded on 3 December 2026. Support changes quickly, so recheck the linked sources before relying on it.

Check target browser support with `@supports (corner-shape: squircle)` and inspect the curved edge at actual size. Chrome shipped corner shaping in 139. WebKit documents implementation fixes in Safari Technology Preview, while MDN's compatibility data lists Safari 27.3 and Firefox preview. Firefox's implementation tracker records a Nightly-only rollout. Keep a plain `border-radius` fallback for target builds without support.

[CSS Borders Level 4](https://drafts.csswg.org/css-borders-4/#corner-shaping) · [Chrome 139](https://developer.chrome.com/release-notes/139) · [WebKit](https://webkit.org/blog/18357/release-notes-for-safari-technology-preview-253/) · [Browser compatibility data](https://github.com/mdn/browser-compat-data/blob/main/css/properties/corner-shape.json) · [Firefox Nightly](https://bugzilla.mozilla.org/show_bug.cgi?id=2070927)
