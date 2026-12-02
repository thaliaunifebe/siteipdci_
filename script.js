document.addEventListener('DOMContentLoaded', () => {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(n) {
      const tag = n.parentElement.tagName;
      return ['SCRIPT', 'STYLE', 'NOSCRIPT'].includes(tag)
        ? NodeFilter.FILTER_REJECT
        : NodeFilter.FILTER_ACCEPT;
    }
  });

  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);

  nodes.forEach(n => {
    n.nodeValue = n.nodeValue
      .replace(/í/g, 'ı\u0301') // í vira ı + acento
      .replace(/i/g, 'ı');      // i vira ı
  });
});