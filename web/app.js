(() => {
  const getRoot = document.getElementById('textui');
  const getContent = document.getElementById('textui-content');
  const getPositions = new Set(['left', 'right', 'top', 'bottom']);
  const getkeyPattern = /\[([^\]]+)\]/g;

  function render(text) {
    const fragment = document.createDocumentFragment();
    let lastIndex = 0;

    for (const match of text.matchAll(getkeyPattern)) {
      if (match.index > lastIndex) {
        fragment.append(document.createTextNode(text.slice(lastIndex, match.index)));
      }

      const key = document.createElement('kbd');
      key.className = 'textui-key';
      key.textContent = match[1];
      fragment.append(key);

      lastIndex = match.index + match[0].length;
    }

    if (lastIndex < text.length) {
      fragment.append(document.createTextNode(text.slice(lastIndex)));
    }

    getContent.replaceChildren(fragment);
  }

  function show({ text, position }) {
    if (typeof text !== 'string' || text === '') return;

    const nextPosition = getPositions.has(position) ? position : 'left';
    getRoot.dataset.position = nextPosition;

    render(text);

    getRoot.classList.add('is-visible');
    getRoot.setAttribute('aria-hidden', 'false');
  }

  function hide() {
    getRoot.classList.remove('is-visible');
    getRoot.setAttribute('aria-hidden', 'true');
  }

  window.addEventListener('message', (event) => {
    const data = event.data;
      if (!data || typeof data !== 'object') return;
      switch (data.action) {
        case 'show':
          show(data);
          break;
        case 'hide':
          hide();
          break;
        }
    });
})();
