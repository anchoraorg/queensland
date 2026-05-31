export default async function decorate(block) {
  // 1. Parse block table rows from delivered HTML structure
  const rows = [...block.children].map((row) => {
    const cols = [...row.children];
    const ctaLink = cols[2]?.querySelector('a');
    const imageCol = cols[3];
    const imageLink = imageCol?.querySelector('a.button')
      || imageCol?.querySelector('.button-container a')
      || imageCol?.querySelector('a');
    const imageUrl = imageLink?.getAttribute('href')
      || imageLink?.href
      || imageCol?.textContent.trim().split('\n')[0]
      || '';
    return {
      name: cols[0]?.textContent.trim() || '',
      description: cols[1]?.textContent.trim() || '',
      ctaText: ctaLink?.textContent.trim() || 'Explore',
      ctaHref: ctaLink?.getAttribute('href') || ctaLink?.href || '#',
      image: imageUrl,
    };
  });

  // 2. Clear block and build structure
  block.textContent = '';

  const mapCol = document.createElement('div');
  mapCol.className = 'rmc-map-col';

  const carouselCol = document.createElement('div');
  carouselCol.className = 'rmc-carousel-col';

  block.append(mapCol, carouselCol);

  // 3. Region key mapping (order matches slides)
  const regionKeys = [
    'Brisbane',
    'Gold-Coast',
    'Sunshine-Coast',
    'The-Whitsundays',
    'Tropical-North-Queensland',
    'Southern-Great-Barrier-Reef',
    'Fraser-Coast',
    'Great-Barrier-Reef',
    'Mackay-region',
    'Outback-Queensland',
    'Southern-Queensland-Country',
    'Townsville-North-Queensland',
  ];

  // 4. Fetch and inline SVG map
  try {
    const resp = await fetch('/blocks/region-map-carousel/queensland-map.svg');
    if (resp.ok) {
      const svgText = await resp.text();
      mapCol.innerHTML = svgText;
    }
  } catch (e) { /* fallback: no map */ }

  // Artist credit
  const credit = document.createElement('p');
  credit.className = 'rmc-artist-credit';
  credit.textContent = "Artist: Brian 'Binna' Swindley";
  mapCol.append(credit);

  // 5. Build carousel
  const slidesWrapper = document.createElement('div');
  slidesWrapper.className = 'rmc-slides';
  slidesWrapper.setAttribute('aria-live', 'polite');

  rows.forEach((item, i) => {
    const slide = document.createElement('div');
    slide.className = `rmc-slide${i === 0 ? ' active' : ''}`;
    slide.innerHTML = `
      <div class="rmc-slide-image" style="background-image: url('${item.image}')"></div>
      <div class="rmc-slide-content">
        <h3 class="rmc-region-name">${item.name}</h3>
        <p class="rmc-description">${item.description}</p>
        <a href="${item.ctaHref}" class="rmc-cta">${item.ctaText}</a>
      </div>
    `;
    slidesWrapper.append(slide);
  });

  carouselCol.append(slidesWrapper);

  // Navigation
  const nav = document.createElement('div');
  nav.className = 'rmc-nav';
  nav.innerHTML = `
    <button class="rmc-prev" aria-label="Previous region">&#10094;</button>
    <button class="rmc-next" aria-label="Next region">&#10095;</button>
  `;
  carouselCol.append(nav);

  // 6. Carousel logic
  let currentIndex = 0;
  const slides = slidesWrapper.querySelectorAll('.rmc-slide');
  const prevBtn = nav.querySelector('.rmc-prev');
  const nextBtn = nav.querySelector('.rmc-next');

  function activateSlide(index) {
    slides.forEach((s, i) => {
      s.classList.toggle('active', i === index);
    });
    currentIndex = index;

    // Update map
    const paths = mapCol.querySelectorAll('.rmc-region');
    paths.forEach((p) => p.classList.remove('active'));
    if (regionKeys[index]) {
      const target = mapCol.querySelector(`[data-region="${regionKeys[index]}"]`);
      if (target) target.classList.add('active');
    }

    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === slides.length - 1;
  }

  prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) activateSlide(currentIndex - 1);
  });

  nextBtn.addEventListener('click', () => {
    if (currentIndex < slides.length - 1) activateSlide(currentIndex + 1);
  });

  // 7. SVG click handlers
  const regionPaths = mapCol.querySelectorAll('.rmc-region');
  regionPaths.forEach((path) => {
    const region = path.getAttribute('data-region');
    const idx = regionKeys.indexOf(region);
    if (idx >= 0) {
      path.addEventListener('click', () => activateSlide(idx));
      path.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activateSlide(idx);
        }
      });
    }
  });

  // Initialize first slide
  activateSlide(0);
}
