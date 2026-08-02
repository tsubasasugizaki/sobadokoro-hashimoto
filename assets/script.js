(() => {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.global-nav');

  const footer = document.querySelector('.site-footer');
  if (footer && !footer.querySelector('.instagram-band')) {
    footer.insertAdjacentHTML('afterbegin', `
      <a class="instagram-band" href="https://www.instagram.com/soba.hashimoto/" target="_blank" rel="noopener" aria-label="そば処橋本のInstagramを開く">
        <span class="container instagram-band-inner">
          <svg class="instagram-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <rect x="5" y="5" width="38" height="38" rx="11"></rect>
            <circle cx="24" cy="24" r="9"></circle>
            <circle cx="35.5" cy="12.5" r="1.8" fill="currentColor" stroke="none"></circle>
          </svg>
          <span class="instagram-copy"><span class="instagram-kicker">@SOBA.HASHIMOTO</span><strong>最新情報はInstagramで配信中</strong><small>季節限定のお品や営業情報をお届けしています。</small></span>
          <span class="instagram-arrow">フォローする ↗</span>
        </span>
      </a>`);
  }

  const footerBrand = footer?.querySelector('.footer-brand .brand');
  if (footerBrand) {
    footerBrand.className = 'footer-logo';
    footerBrand.setAttribute('aria-label', 'そば処橋本 トップページ');
    footerBrand.innerHTML = '<img src="assets/images/hashimoto-logo.png" alt="そば処 橋本">';
  }

  const menuImages = {
    'sets|ミニ桜えび天丼セット': 'image49.jpg',
    'sets|ミニ天丼セット': 'image50.jpg',
    'sets|ミニとろろ飯セット': 'image24.jpg',
    'sets|ミニ湘南しらす丼セット': 'image25.jpg',
    'shirasu|ミニ湘南しらす丼とざるそば 又は たぬきそば': 'image26.jpg',
    'shirasu|ミニ湘南しらす丼セット': 'image27.jpg',
    'shirasu|釜揚げしらす丼と2種のそば': 'image51.JPG',
    'shirasu|生しらす軍艦（1巻）': 'image53.JPG',
    'shirasu|生しらす': 'image54.JPG',
    'shirasu|しらすおろし（釜揚げしらす）': 'image57.JPG',
    'cold|桜えび天ざる': 'image44.jpg',
    'cold|天ざる': 'image59.JPG',
    'cold|かき揚げ天ざる': 'image60.JPG',
    'cold|ざるそば': 'image61.JPG',
    'cold|もりそば': 'image62.JPG',
    'cold|とろろそば': 'image63.JPG',
    'cold|鴨付けざる': 'image29.JPG',
    'cold|おろしそば': 'image64.JPG',
    'cold|北条五代そば': 'image65.JPG',
    'cold|山かけとろろの冷やしそば': 'image14.jpg',
    'cold|梅しらすおろしそば': 'image30.jpg',
    'hot|桜えび天ぷらそば': 'image70.JPG',
    'hot|天ぷらそば': 'image66.JPG',
    'hot|かき揚げ天ぷらそば': 'image67.JPG',
    'hot|鴨南ばん': 'image31.JPG',
    'hot|山芋コロコロ': 'image15.JPG',
    'hot|山かけそば': 'image68.JPG',
    'hot|おかめそば': 'image32.JPG',
    'hot|カレー南蛮': 'image33.JPG',
    'hot|鍋焼きうどん': 'image74.JPG',
    'rice|桜えび天丼': 'image35.jpg',
    'rice|天丼': 'image76.jpg',
    'rice|かき揚げ天丼': 'image88.JPG',
    'sides|そば寿司': 'image78.JPG',
    'sides|茶わん蒸し': 'image79.JPG',
    'sides|とろろ磯辺揚げ': 'image80.JPG',
    'sides|もずく酢': 'image81.JPG',
    'sides|板わさ': 'image82.JPG',
    'sides|桜えび天ぷら（単品）': 'image83.JPG',
    'sides|天ぷら盛り合わせ': 'image84.JPG',
    'sides|かき揚げ天ぷら（単品）': 'image85.JPG',
    'sides|そば味噌': 'image86.JPG',
    'sides|冷奴': 'image87.JPG'
  };

  const menuCategories = {
    sets: { label: 'おすすめ', description: '蕎麦とご飯ものを一度に楽しめるセット。' },
    shirasu: { label: '湘南しらす', description: '相模湾のしらすを味わう、土地ならではの一品。' },
    cold: { label: '冷たいそば', description: '蕎麦の香りとのど越しを楽しむ冷たい一枚。' },
    hot: { label: '温かいそば', description: '出汁の香りがふわりと広がる温かい一杯。' },
    rice: { label: '丼物', description: '揚げたての天ぷらと丼つゆを熱々で。' },
    sides: { label: '一品料理', description: '蕎麦前にも、お食事にもう一品にも。' },
    drinks: { label: 'お飲み物', description: 'お食事とともにお楽しみください。' }
  };

  document.querySelectorAll('.menu-row').forEach((row) => {
    const nameElement = row.querySelector('.menu-name');
    const sectionId = row.closest('.menu-section')?.id;
    if (!nameElement || !sectionId || !menuCategories[sectionId]) return;
    const name = nameElement.textContent.trim();
    const imageName = menuImages[`${sectionId}|${name}`];
    const category = menuCategories[sectionId];
    const label = document.createElement('span');
    label.className = 'menu-card-label';
    label.textContent = category.label;
    const description = document.createElement('p');
    description.className = 'menu-description';
    description.textContent = category.description;
    row.prepend(label);
    nameElement.insertAdjacentElement('afterend', description);
    if (imageName) {
      const thumbnail = document.createElement('img');
      thumbnail.className = 'menu-thumb';
      thumbnail.src = `assets/images/menu/${imageName}`;
      thumbnail.alt = name;
      thumbnail.loading = 'lazy';
      thumbnail.decoding = 'async';
      row.prepend(thumbnail);
      row.classList.add('menu-row--photo');
    } else {
      row.classList.add('menu-row--plain');
    }
  });

  const closeNav = () => {
    if (!toggle || !nav) return;
    toggle.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
    document.body.classList.remove('nav-open');
  };

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const next = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(next));
      nav.classList.toggle('is-open', next);
      document.body.classList.toggle('nav-open', next);
    });
    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) closeNav();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeNav();
    });
  }

  const updateHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 36);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  const revealTargets = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach((target) => observer.observe(target));
  } else {
    revealTargets.forEach((target) => target.classList.add('is-visible'));
  }

  document.querySelectorAll('.faq-question').forEach((button) => {
    button.addEventListener('click', () => {
      const answer = document.getElementById(button.getAttribute('aria-controls'));
      const next = button.getAttribute('aria-expanded') !== 'true';
      button.setAttribute('aria-expanded', String(next));
      answer?.classList.toggle('is-open', next);
    });
  });

  const chips = document.querySelectorAll('.menu-chip');
  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      chips.forEach((item) => item.setAttribute('aria-pressed', 'false'));
      chip.setAttribute('aria-pressed', 'true');
      document.querySelector(chip.dataset.target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
})();
