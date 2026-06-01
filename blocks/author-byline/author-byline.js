export default function decorate(block) {
  const rows = [...block.children];
  const firstRow = rows[0];
  if (!firstRow) return;

  const cols = [...firstRow.children];
  const imgCol = cols[0];
  const nameCol = cols[1];
  const dateCol = cols[2];

  block.textContent = '';

  const section = document.createElement('section');
  section.setAttribute('aria-label', 'Author');
  section.className = 'author-byline-section';

  // Top divider
  const topDivider = document.createElement('div');
  topDivider.className = 'author-divider author-divider-top';
  section.append(topDivider);

  // Author row
  const authorRow = document.createElement('div');
  authorRow.className = 'author-row';

  // Avatar
  const avatarWrapper = document.createElement('div');
  avatarWrapper.className = 'author-avatar';
  const img = imgCol?.querySelector('img');
  if (img) {
    const avatar = document.createElement('img');
    avatar.src = img.src;
    avatar.alt = img.alt || '';
    avatarWrapper.append(avatar);
  }
  authorRow.append(avatarWrapper);

  // Text (name + date)
  const textWrapper = document.createElement('div');
  textWrapper.className = 'author-text';

  const namePara = document.createElement('p');
  namePara.className = 'author-name';
  namePara.textContent = nameCol?.textContent.trim() || '';

  const datePara = document.createElement('p');
  datePara.className = 'author-date';
  datePara.textContent = dateCol?.textContent.trim() || '';

  textWrapper.append(namePara, datePara);
  authorRow.append(textWrapper);
  section.append(authorRow);

  // Bottom divider
  const bottomDivider = document.createElement('div');
  bottomDivider.className = 'author-divider author-divider-bottom';
  section.append(bottomDivider);

  block.append(section);
}
