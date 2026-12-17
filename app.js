(() => {
  'use strict';

  const projects = portfolioData.projects;
  const grid = document.getElementById('work-grid');
  const websiteGrid = document.getElementById('website-grid');
  const archive = document.getElementById('archive-list');
  const caseDialog = document.getElementById('case-dialog');
  const caseContent = document.getElementById('case-content');
  const imageDialog = document.getElementById('image-dialog');
  const fullImage = document.getElementById('full-image');
  const toast = document.getElementById('toast');
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.getElementById('main-nav');
  let caseTrigger = null;
  let imageTrigger = null;
  let toastTimer;

  const escape = (value) => String(value).replace(/[&<>"']/g, (character) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[character]));
  const cardTags = {
    younman: ['예약·회원 관리', '센터별 데이터'],
    gakdo: ['API 수집', '알림·팔로우'],
    skinmbti: ['문답·유형 결과', '상품 연계'],
    glygofit: ['제품 관리', '콘텐츠 운영'],
    sbhcfood: ['상품 소개', '쇼핑몰'],
    growthrnd: ['화면·메뉴 구성', '슬라이드']
  };

  function mediaHTML(project) {
    if (!project.cover) return `<span class="site-reference"><strong>${escape(project.title)}</strong><span>${escape(project.domain)}</span></span>`;
    const screenshot = `<img src="${escape(project.cover)}" alt="${escape(project.coverAlt)}" loading="lazy" decoding="async">`;
    if (project.media === 'market') {
      return `<span class="market-stack">${screenshot}<span class="mini-flow"><span>거래소 API</span><span>DB 저장</span><span>등락 계산</span></span></span>`;
    }
    return `<span class="media-browser">${screenshot}</span>`;
  }

  function cardHTML(id) {
    const project = projects[id];
    const target = project.referenceOnly ? `href="${escape(project.url)}" target="_blank" rel="noopener noreferrer"` : `type="button" data-project="${id}"`;
    const tag = project.referenceOnly ? 'a' : 'button';
    const actionLabel = project.referenceOnly ? '사이트 보기' : '자세히 보기';
    return `<article class="project-card${project.cover ? '' : ' text-card'}" data-category="${escape(project.category)}">
      ${project.cover ? `<${tag} class="project-media ${escape(project.media)}-media" ${target} aria-label="${escape(project.title)} ${project.referenceOnly ? '사이트 보기' : '프로젝트 상세 보기'}">${mediaHTML(project)}</${tag}>` : ''}
      <div class="project-card-body"><h3><${tag} ${target}>${escape(project.title)}</${tag}></h3><p class="project-summary">${escape(project.summary)}</p><div class="project-bottom"><div class="project-tags">${(cardTags[id] || []).map((tag) => `<span>${escape(tag)}</span>`).join('')}</div><${tag} class="case-link" ${target} aria-label="${escape(project.title)} ${actionLabel}">${actionLabel}</${tag}></div></div>
    </article>`;
  }
  grid.innerHTML = portfolioData.featured.map(cardHTML).join('');
  websiteGrid.innerHTML = portfolioData.websites.map(cardHTML).join('');

  archive.innerHTML = portfolioData.archive.map((id) => {
    const project = projects[id];
    return `<button class="archive-item" type="button" data-project="${id}" aria-label="${escape(project.title)} 프로젝트 상세 보기"><span class="archive-date">${escape(project.period.slice(0, 4))}</span><span class="archive-description"><strong>${escape(project.title)}</strong><span>${escape(project.summary)}</span></span></button>`;
  }).join('');

  document.querySelectorAll('[data-filter]').forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      let count = 0;
      document.querySelectorAll('[data-filter]').forEach((item) => {
        const active = item === button;
        item.classList.toggle('active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      grid.classList.toggle('filtered', filter !== 'all');
      grid.querySelectorAll('.project-card').forEach((card) => {
        card.hidden = filter !== 'all' && card.dataset.category !== filter;
        if (!card.hidden) count += 1;
      });
      document.getElementById('work-count').textContent = `프로젝트 ${count}개`;
      document.getElementById('filter-status').textContent = `${button.textContent} 프로젝트 ${count}개를 표시합니다.`;
    });
  });

  function openCase(id, trigger) {
    const project = projects[id];
    if (!project) return;
    caseTrigger = trigger;
    const diagram = project.flow ? `<section class="case-section"><h3>${escape(project.flowTitle)}</h3><div class="case-diagram">${project.flow.map((node, index) => `${index ? '<span class="flow-connector" aria-hidden="true"></span>' : ''}<div class="flow-node"><strong>${escape(node.title)}</strong><small>${escape(node.text)}</small></div>`).join('')}</div></section>` : '';
    const gallery = project.gallery.length ? `<section class="case-section"><h3>프로젝트 화면</h3><p class="gallery-hint">화면을 선택하면 크게 볼 수 있습니다.</p><div class="case-gallery">${project.gallery.map((item) => `<figure><button type="button" data-image="${escape(item.src)}" data-caption="${escape(item.caption)}" aria-label="${escape(item.caption)} 확대"><img src="${escape(item.src)}" alt="${escape(item.caption)}" loading="lazy" decoding="async"><span class="zoom-label">크게 보기</span></button><figcaption>${escape(item.caption)}</figcaption></figure>`).join('')}</div></section>` : '';
    caseContent.innerHTML = `<header class="case-header"><h2 id="case-title" tabindex="-1">${escape(project.title)}</h2><p class="case-lead">${escape(project.lead)}</p></header>
      <dl class="case-meta"><div><dt>참여 내용</dt><dd>${escape(project.role)}</dd></div>${project.period ? `<div><dt>기간 / 구분</dt><dd>${escape(project.period)}</dd></div>` : ''}<div class="case-meta-wide"><dt>${escape(project.stackLabel || '기술 구성')}</dt><dd>${project.stack.map((tag) => `<span>${escape(tag)}</span>`).join('')}</dd></div></dl>
      ${project.overviewOnly ? '' : `<div class="case-summary-grid"><article><h3>프로젝트 배경</h3><p>${escape(project.context)}</p></article><article><h3>담당 작업</h3><p>${escape(project.contribution)}</p></article></div>`}
      <section class="case-section"><h3>${escape(project.featuresTitle || (id === 'green' ? '수행 내용' : '주요 구현 내용'))}</h3><ul class="case-feature-list">${project.features.map((feature) => `<li><h4>${escape(feature.title)}</h4><p>${escape(feature.text)}</p></li>`).join('')}</ul></section>
      ${project.screenOverview ? `<section class="case-section"><h3>화면 구성</h3><p class="case-screen-overview">${escape(project.screenOverview)}</p></section>` : ''}
      ${diagram}${gallery}
      <footer class="case-footer">${project.url ? `<a class="button button-primary" href="${escape(project.url)}" target="_blank" rel="noopener noreferrer">프로젝트 사이트 보기</a>` : ''}<button class="button button-secondary" type="button" data-close-case>목록으로 돌아가기</button></footer>`;
    caseDialog.showModal();
    document.body.classList.add('dialog-open');
    caseDialog.scrollTop = 0;
    document.getElementById('case-title').focus({preventScroll: true});
  }

  function closeCase() {
    if (caseDialog.open) caseDialog.close();
  }

  function openImage(src, caption, trigger) {
    imageTrigger = trigger;
    fullImage.src = src;
    fullImage.alt = caption;
    document.getElementById('full-image-caption').textContent = caption;
    imageDialog.showModal();
    imageDialog.scrollTop = 0;
  }

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-project]');
    if (trigger) openCase(trigger.dataset.project, trigger);
    const imageButton = event.target.closest('[data-image]');
    if (imageButton) openImage(imageButton.dataset.image, imageButton.dataset.caption, imageButton);
    if (event.target.closest('[data-close-case]')) closeCase();
    if (event.target.closest('[data-close-image]')) imageDialog.close();
  });

  [caseDialog, imageDialog].forEach((dialog) => {
    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
  });

  caseDialog.addEventListener('close', () => {
    document.body.classList.remove('dialog-open');
    if (caseTrigger && caseTrigger.isConnected) caseTrigger.focus({preventScroll: true});
  });
  imageDialog.addEventListener('close', () => {
    fullImage.removeAttribute('src');
    if (imageTrigger && imageTrigger.isConnected) imageTrigger.focus({preventScroll: true});
  });

  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
  }
  menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenu(false);
  });

  function announce(message) {
    window.clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add('show');
    toastTimer = window.setTimeout(() => toast.classList.remove('show'), 3000);
  }

  document.querySelector('[data-copy-email]').addEventListener('click', async (event) => {
    const value = event.currentTarget.dataset.copyEmail;
    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
        copied = true;
      }
    } catch (_) { /* The local-file fallback below also works without clipboard permission. */ }
    if (!copied) {
      const input = document.createElement('textarea');
      input.value = value;
      input.setAttribute('aria-label', '복사할 이메일 주소');
      input.style.cssText = 'position:fixed;left:-9999px;top:0;';
      document.body.appendChild(input);
      input.select();
      try { copied = document.execCommand('copy'); } catch (_) { copied = false; }
      input.remove();
    }
    if (copied) {
      announce('이메일 주소를 복사했습니다.');
    } else {
      const range = document.createRange();
      range.selectNodeContents(document.querySelector('.contact-email'));
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      announce('주소를 선택했습니다. 복사 단축키를 눌러 주세요.');
    }
  });

  if ('IntersectionObserver' in window) {
    const navLinks = Array.from(nav.querySelectorAll('a[href^="#"]'));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          if (link.getAttribute('href') === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, {rootMargin: '-12% 0px -60% 0px', threshold: 0});
    ['work', 'about', 'contact'].forEach((id) => observer.observe(document.getElementById(id)));
  }
})();
