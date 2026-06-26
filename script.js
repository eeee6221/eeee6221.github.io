const translations = {
  'zh-Hant': {
    brandRole: '互動設計師 / 前端創作者',
    navAbout: '關於',
    navWorks: '事蹟',
    navContact: '聯絡',
    heroEyebrow: '電子名片 / 互動履歷 / 作品索引',
    heroName: '黃家怡',
    heroLead: '我把產品策略、視覺敘事與前端動畫揉在一起，做出像科技發表會一樣滑順、像私人筆記一樣真誠的數位體驗。',
    heroPrimary: '開始合作',
    heroSecondary: '查看事蹟',
    deviceCaption: '虛構角色檔案',
    metricOne: '完成專案',
    metricTwo: '國際獎項入圍',
    metricThree: '平均滿意度',
    metricFour: '年跨域經驗',
    aboutTitle: '關於我',
    aboutBody: '家怡是一位喜歡奶茶色、柔和光影與互動網站的創作者，白天拆解使用者旅程，晚上把聲音、光影與介面變成可以互動的故事。她相信好的網站不只要漂亮，還要讓每一次滑動都有理由。',
    chipOne: '生成藝術',
    chipTwo: '咖啡風味地圖',
    chipThree: '城市夜拍',
    chipFour: '產品策略',
    chipFive: '動態字體',
    worksTitle: '關於我 - 事蹟',
    worksIntro: '以下皆為示範用的虛擬資料，用來展示個人品牌、作品節奏與動態內容呈現。',
    storyOneTitle: '設計 Future Desk 智慧工作站體驗',
    storyOneBody: '從研究、資訊架構到高擬真原型，用 6 週完成一套含手勢控制、語音摘要與情境燈光的概念產品。',
    storyTwoTitle: '打造 120 個可重用微互動',
    storyTwoBody: '把按鈕、卡片、切換器、資料圖表全部動起來，讓品牌的速度感能被使用者真的感覺到。',
    storyThreeTitle: '刷新獨立音樂平台識別',
    storyThreeBody: '用高反差色彩、可變字體與聲波圖形建立品牌系統，首月會員轉換提升 31%。',
    storyFourTitle: '策劃沉浸式虛擬展間',
    storyFourBody: '將 3D 展品、滑動敘事與聲音導覽整合到瀏覽器中，讓參觀停留時間增加 2.7 倍。',
    capTitle: '能力組合',
    capOne: '產品策略與使用者研究',
    capTwo: '視覺系統與品牌敘事',
    capThree: 'HTML / CSS / JavaScript',
    capFour: 'GSAP 動態體驗設計',
    contactTitle: '聯絡我',
    contactBody: '想聊品牌網站、互動履歷、作品集或一個還沒被命名的點子，都可以從這裡開始。',
    contactPlace: '台北市大安區 / 可遠端合作',
  },
  en: {
    brandRole: 'Interaction Designer / Front-end Maker',
    navAbout: 'About',
    navWorks: 'Milestones',
    navContact: 'Contact',
    heroEyebrow: 'Digital card / Interactive resume / Portfolio index',
    heroName: 'Chia-Yi Huang',
    heroLead: 'I blend product strategy, visual storytelling, and front-end motion into digital experiences that feel as smooth as a launch keynote and as honest as a private notebook.',
    heroPrimary: 'Start a Project',
    heroSecondary: 'View Milestones',
    deviceCaption: 'Fictional profile',
    metricOne: 'Projects shipped',
    metricTwo: 'Award shortlists',
    metricThree: 'Avg. satisfaction',
    metricFour: 'Years across fields',
    aboutTitle: 'About Me',
    aboutBody: 'Chia-Yi, also known as e, is a creator who loves milk tea tones, soft light, and interactive websites. By day, she maps user journeys; by night, she turns sound, light, and interfaces into interactive stories.',
    chipOne: 'Generative art',
    chipTwo: 'Coffee flavor maps',
    chipThree: 'Urban night shots',
    chipFour: 'Product strategy',
    chipFive: 'Kinetic typography',
    worksTitle: 'About Me - Milestones',
    worksIntro: 'All details below are fictional placeholders designed to show personal branding, portfolio rhythm, and animated content presentation.',
    storyOneTitle: 'Designed Future Desk, a smart workspace concept',
    storyOneBody: 'From research and information architecture to high-fidelity prototype, she finished a concept product with gesture control, voice summaries, and ambient lighting in six weeks.',
    storyTwoTitle: 'Built 120 reusable micro-interactions',
    storyTwoBody: 'Buttons, cards, switches, and data visualizations all received motion logic so users could actually feel the brand velocity.',
    storyThreeTitle: 'Refreshed an indie music platform identity',
    storyThreeBody: 'A high-contrast color system, variable type, and waveform graphics lifted first-month member conversion by 31%.',
    storyFourTitle: 'Directed an immersive virtual gallery',
    storyFourBody: '3D exhibits, scroll storytelling, and audio guidance were brought into the browser, increasing visit duration by 2.7x.',
    capTitle: 'Capabilities',
    capOne: 'Product strategy and user research',
    capTwo: 'Visual systems and brand narrative',
    capThree: 'HTML / CSS / JavaScript',
    capFour: 'GSAP motion experience design',
    contactTitle: 'Get in Touch',
    contactBody: 'For a brand site, interactive resume, portfolio, or a not-yet-named idea, this is a good place to begin.',
    contactPlace: 'Daan District, Taipei / Remote-friendly',
  },
};

const root = document.documentElement;
const themeToggle = document.querySelector('#themeToggle');
const themeIcon = document.querySelector('#themeIcon');
const langButtons = document.querySelectorAll('.lang-btn');
const cursorGlow = document.querySelector('.cursor-glow');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function applyLanguage(lang) {
  const dictionary = translations[lang] || translations['zh-Hant'];

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.dataset.i18n;
    if (dictionary[key]) {
      element.textContent = dictionary[key];
    }
  });

  document.documentElement.lang = lang;
  langButtons.forEach((button) => {
    button.classList.toggle('active', button.dataset.lang === lang);
  });
  localStorage.setItem('e-language', lang);
}

function applyTheme(theme) {
  root.dataset.theme = theme;
  themeIcon.textContent = theme === 'dark' ? '☾' : '☀';
  themeToggle.setAttribute('aria-label', theme === 'dark' ? '切換為淺色主題' : '切換為深色主題');
  localStorage.setItem('e-theme', theme);
}

function initPreferences() {
  const storedTheme = localStorage.getItem('e-theme');
  const fallbackTheme = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  const storedLanguage = localStorage.getItem('e-language') || 'zh-Hant';

  applyTheme(storedTheme || fallbackTheme);
  applyLanguage(storedLanguage);
}

function initEvents() {
  themeToggle.addEventListener('click', () => {
    applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
    pulse(themeToggle);
  });

  langButtons.forEach((button) => {
    button.addEventListener('click', () => {
      applyLanguage(button.dataset.lang);
      pulse(button);
    });
  });

  document.querySelectorAll('.profile-device, .story-card, .social-panel a').forEach((card) => {
    card.addEventListener('pointermove', handleTilt);
    card.addEventListener('pointerleave', resetTilt);
  });

  if (!reduceMotion) {
    window.addEventListener('pointermove', (event) => {
      cursorGlow.style.transform = `translate(${event.clientX - 180}px, ${event.clientY - 180}px)`;
    });
  }
}

function pulse(target) {
  if (!window.gsap || reduceMotion) return;
  gsap.fromTo(target, { scale: 0.92 }, { scale: 1, duration: 0.45, ease: 'elastic.out(1, 0.45)' });
}

function handleTilt(event) {
  if (reduceMotion) return;
  const rect = event.currentTarget.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;

  event.currentTarget.style.transform = `rotateX(${y * -7}deg) rotateY(${x * 9}deg) translateY(-4px)`;
}

function resetTilt(event) {
  event.currentTarget.style.transform = '';
}

function animateWithGsap() {
  if (!window.gsap || reduceMotion) {
    document.querySelectorAll('[data-animate]').forEach((element) => {
      element.style.opacity = 1;
      element.style.transform = 'none';
    });
    return;
  }

  if (window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  gsap.set('[data-animate]', { opacity: 0, y: 26 });
  gsap.set('.profile-device', { rotateX: 8, rotateY: -12, y: 28 });
  gsap.set('.capability-row i', { scaleX: 0 });

  const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
  intro
    .to('.topbar', { opacity: 1, y: 0, duration: 0.7 })
    .to('.hero-copy [data-animate], .hero-actions', { opacity: 1, y: 0, duration: 0.9, stagger: 0.11 }, '-=0.25')
    .to('.hero-stage', { opacity: 1, y: 0, duration: 0.9 }, '-=0.72')
    .to('.profile-device', { rotateX: 0, rotateY: 0, y: 0, duration: 1.2, ease: 'elastic.out(1, 0.65)' }, '-=0.8');

  gsap.to('.orbital-a', {
    rotate: 360,
    duration: 26,
    repeat: -1,
    ease: 'none',
  });

  gsap.to('.orbital-b', {
    rotate: -360,
    duration: 18,
    repeat: -1,
    ease: 'none',
  });

  gsap.to('.profile-device', {
    y: -14,
    duration: 2.7,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
  });

  if (window.ScrollTrigger) {
    document.querySelectorAll('.metrics article, .section [data-animate]').forEach((element) => {
      gsap.to(element, {
        opacity: 1,
        y: 0,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 88%',
          once: true,
        },
      });
    });

    document.querySelectorAll('.capability-row i').forEach((bar) => {
      gsap.to(bar, {
        scaleX: 1,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: bar,
          start: 'top 90%',
          once: true,
        },
      });
    });

    document.querySelectorAll('[data-count]').forEach((counter) => {
      const target = Number(counter.dataset.count);
      const suffix = target === 96 ? '%' : '+';
      const model = { value: 0 };

      gsap.to(model, {
        value: target,
        duration: 1.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: counter,
          start: 'top 90%',
          once: true,
        },
        onUpdate: () => {
          counter.textContent = `${Math.round(model.value)}${suffix}`;
        },
      });
    });

    gsap.utils.toArray('.story-card').forEach((card, index) => {
      gsap.to(card, {
        yPercent: index % 2 === 0 ? -6 : 6,
        ease: 'none',
        scrollTrigger: {
          trigger: card,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    });
  } else {
    gsap.to('.metrics article, .section [data-animate]', {
      opacity: 1,
      y: 0,
      duration: 0.75,
      ease: 'power3.out',
      stagger: 0.05,
      delay: 0.25,
    });

    gsap.to('.capability-row i', {
      scaleX: 1,
      duration: 1,
      ease: 'power3.out',
      delay: 0.35,
    });

    document.querySelectorAll('[data-count]').forEach((counter) => {
      const target = Number(counter.dataset.count);
      counter.textContent = `${target}${target === 96 ? '%' : '+'}`;
    });
  }
}

initPreferences();
initEvents();
animateWithGsap();
