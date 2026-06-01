export default function decorate(block) {
  const links = block.querySelectorAll('a');
  const items = [];

  links.forEach((link) => {
    items.push(link);
  });

  // Get the last text node (current page title)
  const lastText = block.textContent.trim().split('>').pop().trim();

  block.textContent = '';

  const nav = document.createElement('nav');
  nav.setAttribute('aria-label', 'breadcrumb');
  nav.className = 'breadcrumb-nav';

  items.forEach((link, i) => {
    const a = document.createElement('a');
    a.href = link.href;
    a.textContent = link.textContent.trim();
    nav.append(a);

    if (i < items.length - 1 || lastText) {
      const sep = document.createElement('span');
      sep.className = 'breadcrumb-sep';
      sep.setAttribute('aria-hidden', 'true');
      nav.append(sep);
    }
  });

  if (lastText) {
    const current = document.createElement('span');
    current.className = 'breadcrumb-current';
    current.textContent = lastText;
    nav.append(current);
  }

  block.append(nav);
}
