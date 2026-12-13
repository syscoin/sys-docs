// Keep column names beside their values when wide reference tables stack on a phone.
module.exports = function tableLabels() {
  function heading(node) {
    return node.value ?? (node.children || []).map(heading).join('');
  }

  function visit(node) {
    if (node.type !== 'table') {
      node.children?.forEach(visit);
      return;
    }
    const [head, ...rows] = node.children;
    const names = head.children.map(heading);
    function annotate(element, props) {
      const data = (element.data ??= {});
      data.hProperties = {...data.hProperties, ...props};
    }
    if (names.length === 2 && names[1] === 'Bytes') {
      annotate(node, {className: 'byte-counts'});
      return;
    }
    if (names.length < 3 && names[0] !== 'Check') return;
    annotate(node, {className: 'stack-on-phone', role: 'table'});
    annotate(head, {role: 'row'});
    head.children.forEach(cell => annotate(cell, {scope: 'col', role: 'columnheader'}));
    for (const row of rows) {
      annotate(row, {role: 'row'});
      row.children.forEach((cell, i) => annotate(cell, {role: 'cell', 'data-column': names[i]}));
    }
  }
  return visit;
};
