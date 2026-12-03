// Paste into DevTools, or evaluate in a browser test. The result is a list of candidates.
((root = document, tolerance = 1) => {
  const corners = [
    ['top-left', 'left', 'top'],
    ['top-right', 'right', 'top'],
    ['bottom-right', 'right', 'bottom'],
    ['bottom-left', 'left', 'bottom']
  ];
  const boxes = new WeakMap();

  function radiusPart(value, side) {
    if (!/^(?:0|\d+(?:\.\d+)?(?:px|%)|\.\d+(?:px|%))$/.test(value)) return NaN;
    const number = parseFloat(value);
    return value.endsWith('%') ? number * side / 100 : number;
  }

  function box(element) {
    if (boxes.has(element)) return boxes.get(element);
    const style = getComputedStyle(element);
    const rect = element.getBoundingClientRect();
    const transform = style.transform === 'none' ? null : new DOMMatrixReadOnly(style.transform);
    const localScale = transform && (!transform.is2D || transform.a !== 1 || transform.b !== 0 ||
      transform.c !== 0 || transform.d !== 1);
    const unsupportedFrame = Boolean(localScale ||
      (style.scale && style.scale !== 'none') || (style.rotate && style.rotate !== 'none') ||
      (style.perspective && style.perspective !== 'none') || Number(style.zoom || 1) !== 1);
    const unsupportedAncestor = element.parentElement && box(element.parentElement).unsupportedFrame;
    const radii = corners.map(([corner]) => {
      const [x, y = x] = style.getPropertyValue('border-' + corner + '-radius').trim().split(/\s+/);
      const pair = [radiusPart(x, rect.width), radiusPart(y, rect.height)];
      return pair.includes(0) ? [0, 0] : pair;
    });
    const [tl, tr, br, bl] = radii;
    const factor = Math.min(1, rect.width / (tl[0] + tr[0]), rect.width / (bl[0] + br[0]),
      rect.height / (tl[1] + bl[1]), rect.height / (tr[1] + br[1]));
    const out = {
      style,
      rect,
      radii: radii.map(([x, y]) => [x * factor, y * factor]),
      unsupportedFrame: unsupportedFrame || unsupportedAncestor,
      usable: rect.width > 0 && rect.height > 0 && element.getClientRects().length === 1 &&
        style.visibility === 'visible' && !unsupportedFrame && !unsupportedAncestor && Number.isFinite(factor) &&
        (!style.borderShape || style.borderShape === 'none')
    };
    boxes.set(element, out);
    return out;
  }

  function selector(element) {
    const parts = [];
    for (let node = element; node; node = node.parentElement) {
      if (node.id && document.querySelectorAll('#' + CSS.escape(node.id)).length === 1) {
        parts.unshift('#' + CSS.escape(node.id));
        break;
      }
      const tag = CSS.escape(node.localName);
      let index = 1;
      for (let sibling = node.previousElementSibling; sibling; sibling = sibling.previousElementSibling) {
        if (sibling.localName === node.localName) index++;
      }
      parts.unshift(tag + ':nth-of-type(' + index + ')');
    }
    return parts.join(' > ');
  }

  const findings = [];
  for (const child of root.querySelectorAll('*')) {
    if (!(child instanceof HTMLElement) || !(child.parentElement instanceof HTMLElement)) continue;
    const parent = child.parentElement;
    const outer = box(parent);
    if (!outer.usable || !outer.radii.some(([x, y]) => x > 0 && y > 0)) continue;
    const inner = box(child);
    if (!inner.usable) continue;
    const rounded = inner.radii.some(([x, y]) => x > 0 && y > 0);
    const painted = !['transparent', 'rgba(0, 0, 0, 0)'].includes(inner.style.backgroundColor) ||
      inner.style.backgroundImage !== 'none' || child.matches('img, video, canvas, input, button, select, textarea');
    if (!rounded && !painted) continue;
    const inset = {
      left: inner.rect.left - outer.rect.left,
      top: inner.rect.top - outer.rect.top,
      right: outer.rect.right - inner.rect.right,
      bottom: outer.rect.bottom - inner.rect.bottom
    };
    if (Object.values(inset).some(value => value < -tolerance)) continue;
    // Ignore small standalone controls where the child spans little of the shell on both axes.
    if (inner.rect.width < outer.rect.width / 2 && inner.rect.height < outer.rect.height / 2) continue;
    corners.forEach(([corner, horizontal, vertical], index) => {
      const xInset = Math.max(0, inset[horizontal]);
      const yInset = Math.max(0, inset[vertical]);
      const [rx, ry] = outer.radii[index];
      if (!rx || !ry || xInset > rx + tolerance || yInset > ry + tolerance) return;
      const shape = 'corner-' + corner + '-shape';
      if ([outer, inner].some(({style}) => !['', 'round', 'superellipse(1)'].includes(style.getPropertyValue(shape)))) return;
      const expected = [Math.max(0, rx - xInset), Math.max(0, ry - yInset)];
      if (expected.includes(0)) expected.fill(0);
      const actual = inner.radii[index];
      if (actual.every((value, axis) => Math.abs(value - expected[axis]) <= tolerance)) return;
      const px = values => values.map(value => Math.round(value * 100) / 100).join(' × ');
      findings.push({
        parent: selector(parent),
        child: selector(child),
        corner,
        'inset x × y (px)': px([xInset, yInset]),
        'expected rx × ry (px)': px(expected),
        'actual rx × ry (px)': px(actual)
      });
    });
  }
  console.table(findings);
  return findings;
})(document);
