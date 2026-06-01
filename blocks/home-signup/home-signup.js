export default function decorate(block) {
  const rows = [...block.children];
  const imageRow = rows[0];
  const contentRow = rows[1];

  block.textContent = '';

  // Background image — delivered as <a href="imageURL">altText</a>
  const bgWrapper = document.createElement('div');
  bgWrapper.className = 'home-signup-bg';
  const link = imageRow?.querySelector('a');
  if (link) {
    bgWrapper.style.backgroundImage = `url("${link.href}")`;
    bgWrapper.setAttribute('role', 'img');
    bgWrapper.setAttribute('aria-label', link.textContent || '');
  } else {
    const pic = imageRow?.querySelector('picture');
    if (pic) {
      const img = pic.querySelector('img');
      if (img) {
        bgWrapper.style.backgroundImage = `url("${img.src}")`;
        bgWrapper.setAttribute('role', 'img');
        bgWrapper.setAttribute('aria-label', img.alt || '');
      }
    }
  }
  block.append(bgWrapper);

  // Content overlay
  const overlay = document.createElement('div');
  overlay.className = 'home-signup-content';

  if (contentRow) {
    const children = [...contentRow.querySelectorAll(':scope > div > *')];
    children.forEach((el) => {
      if (el.tagName === 'P' && el.querySelector('img')) {
        const icon = document.createElement('div');
        icon.className = 'home-signup-icon';
        const img = el.querySelector('img');
        if (img.src.includes('about:error') || img.src.includes('/content/dam/')) {
          img.src = '/icons/edmicon.svg';
        }
        icon.append(img);
        overlay.append(icon);
      } else if (el.tagName === 'P' && el.querySelector('a') && !el.querySelector('img') && el.children.length === 1) {
        const cta = el.querySelector('a');
        cta.classList.add('button');
        el.classList.add('button-wrapper');
        overlay.append(el.cloneNode(true));
      } else {
        overlay.append(el.cloneNode(true));
      }
    });
  }

  block.append(overlay);
}
