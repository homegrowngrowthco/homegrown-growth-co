// op #1904: gives every body cell of a Markdown table a data-label with its column name, so the
// phone stylesheet can stack each row as a block ("What it costs you: ...") instead of a sideways scroller.
// No dependencies: walks the HAST tree by hand.

function textOf(node) {
  if (!node) return '';
  if (node.type === 'text') return node.value;
  return (node.children || []).map(textOf).join('');
}

function elements(node, tag) {
  return (node.children || []).filter((c) => c.type === 'element' && c.tagName === tag);
}

function walk(node, fn) {
  fn(node);
  for (const c of node.children || []) walk(c, fn);
}

export default function rehypeTableLabels() {
  return (tree) => {
    walk(tree, (node) => {
      if (node.type !== 'element' || node.tagName !== 'table') return;
      const thead = elements(node, 'thead')[0];
      const headRow = thead && elements(thead, 'tr')[0];
      if (!headRow) return;
      const labels = elements(headRow, 'th').map((th) => textOf(th).trim());
      node.properties = { ...(node.properties || {}), className: ['table-stack'] };
      for (const tbody of elements(node, 'tbody')) {
        for (const tr of elements(tbody, 'tr')) {
          elements(tr, 'td').forEach((td, i) => {
            if (labels[i]) td.properties = { ...(td.properties || {}), dataLabel: labels[i] };
          });
        }
      }
    });
  };
}
