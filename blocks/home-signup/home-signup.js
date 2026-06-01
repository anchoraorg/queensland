export default function decorate(block) {
  const rows = [...block.children];
  const imageRow = rows[0];
  const contentRow = rows[1];

  block.textContent = '';

  // Background image
  const bgWrapper = document.createElement('div');
  bgWrapper.className = 'home-signup-bg';
  const pic = imageRow?.querySelector('picture');
  if (pic) {
    bgWrapper.append(pic);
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
        icon.append(el.querySelector('img'));
        overlay.append(icon);
      } else {
        overlay.append(el.cloneNode(true));
      }
    });
  }

  block.append(overlay);
}
