// ============================================================
// Naveed WP — Portfolio interactions
// ============================================================
document.addEventListener('DOMContentLoaded', () => {

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const icon = (path) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${path}</svg>`;

  /* ---------------- Loader ---------------- */
  window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    setTimeout(() => loader.classList.add('hidden'), 500);
  });
  // Fallback in case load event is slow in sandboxed preview
  setTimeout(() => document.getElementById('loader')?.classList.add('hidden'), 2500);

  /* ---------------- Navbar ---------------- */
  const navbar = document.getElementById('navbar');
  const navLinks = document.getElementById('navLinks');
  const navToggle = document.getElementById('navToggle');
  const linkEls = document.querySelectorAll('.nav-links a');

  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
    document.getElementById('backtotop').classList.toggle('show', window.scrollY > 600);

    // active link tracking
    let current = 'home';
    document.querySelectorAll('section[id], div[id="hero"]').forEach(sec => {
      const top = sec.offsetTop - 140;
      if (window.scrollY >= top) current = sec.id;
    });
    linkEls.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
  };
  window.addEventListener('scroll', onScroll);
  onScroll();

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    navLinks.classList.toggle('open');
  });
  linkEls.forEach(a => a.addEventListener('click', () => {
    navToggle.classList.remove('open');
    navLinks.classList.remove('open');
  }));

  /* ---------------- Back to top ---------------- */
  document.getElementById('backtotop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  });

  /* ---------------- Year ---------------- */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------------- Typewriter ---------------- */
  const roles = ['WordPress Developer', 'SEO Specialist', 'Graphic Designer', 'Elementor Expert'];
  const tw = document.getElementById('typewriter');
  if (tw) {
    if (prefersReduced) {
      tw.textContent = roles[0];
    } else {
      let ri = 0, ci = 0, deleting = false;
      const tick = () => {
        const word = roles[ri];
        ci += deleting ? -1 : 1;
        tw.textContent = word.slice(0, ci);
        let delay = deleting ? 40 : 80;
        if (!deleting && ci === word.length) { delay = 1600; deleting = true; }
        else if (deleting && ci === 0) { deleting = false; ri = (ri + 1) % roles.length; delay = 300; }
        setTimeout(tick, delay);
      };
      tick();
    }
  }

  /* ---------------- Hero canvas — connected node network ---------------- */
  const canvas = document.getElementById('hero-canvas');
  if (canvas && !prefersReduced) {
    const ctx = canvas.getContext('2d');
    let w, h, nodes;
    const heroEl = document.getElementById('hero');

    const resize = () => {
      w = canvas.width = heroEl.offsetWidth;
      h = canvas.height = heroEl.offsetHeight;
      const count = Math.min(70, Math.floor((w * h) / 18000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.6
      }));
    };
    window.addEventListener('resize', resize);
    resize();

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      nodes.forEach(n => {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
      });
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            ctx.strokeStyle = `rgba(193,237,0,${0.14 * (1 - dist / 130)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      nodes.forEach(n => {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(193,237,0,0.55)';
        ctx.fill();
      });
      requestAnimationFrame(draw);
    };
    draw();
  }

  /* ---------------- Scroll reveal ---------------- */
  const revealEls = document.querySelectorAll('[data-reveal]');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------------- Animated counters ---------------- */
  const counters = document.querySelectorAll('[data-count]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const dur = 1400;
      const start = performance.now();
      const step = (now) => {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.floor(eased * target);
        if (p < 1) requestAnimationFrame(step); else el.textContent = target;
      };
      requestAnimationFrame(step);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.6 });
  counters.forEach(el => counterObserver.observe(el));

  /* ---------------- About skill bars ---------------- */
  const skillFills = document.querySelectorAll('.skill-fill');
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.dataset.fill + '%';
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  skillFills.forEach(el => skillObserver.observe(el));

  /* ============================================================
     SERVICES DATA
     ============================================================ */
  const svgSet = {
    wp: icon('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a13 13 0 010 18M12 3a13 13 0 000 18"/>'),
    build: icon('<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 9h18M8 20h8"/>'),
    biz: icon('<path d="M3 21h18M5 21V7l7-4 7 4v14M9 9h1M9 13h1M14 9h1M14 13h1M9 21v-5h6v5"/>'),
    folder: icon('<path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/>'),
    cart: icon('<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 002 1.6h9.7a2 2 0 002-1.6L23 6H6"/>'),
    layers: icon('<path d="M12 2l9 5-9 5-9-5 9-5z"/><path d="M3 12l9 5 9-5M3 17l9 5 9-5"/>'),
    layout: icon('<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>'),
    refresh: icon('<path d="M3 12a9 9 0 0115.4-6.4L21 8M21 3v5h-5"/><path d="M21 12a9 9 0 01-15.4 6.4L3 16m0 5v-5h5"/>'),
    palette: icon('<circle cx="12" cy="12" r="9"/><circle cx="8.5" cy="10.5" r="1"/><circle cx="12" cy="8" r="1"/><circle cx="15.5" cy="10.5" r="1"/>'),
    plug: icon('<path d="M9 2v6M15 2v6M6 8h12l-1 5a5 5 0 01-10 0L6 8z"/><path d="M12 17v5"/>'),
    wrench: icon('<path d="M14.7 6.3a4 4 0 10-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 005.4-5.4l-2.8 2.8-2-2 2.8-2.8z"/>'),
    speed: icon('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M5 3l2 2M19 3l-2 2"/>'),
    bug: icon('<rect x="8" y="7" width="8" height="12" rx="4"/><path d="M8 11H4M20 11h-4M9 3l1 3M15 3l-1 3M8 19l-3 2M16 19l3 2M8 15H4M20 15h-4"/>'),
    search: icon('<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>'),
    link: icon('<path d="M10 13a5 5 0 007 0l3-3a5 5 0 00-7-7l-1 1"/><path d="M14 11a5 5 0 00-7 0l-3 3a5 5 0 007 7l1-1"/>'),
    code: icon('<path d="M8 9l-4 3 4 3M16 9l4 3-4 3M13 5l-2 14"/>'),
    pin: icon('<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>'),
    key: icon('<circle cx="8" cy="15" r="4"/><path d="M10.8 12.2L19 4M16 8l3 3M13 5l3 3"/>'),
    audit: icon('<path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="9"/>'),
    console: icon('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9l3 3-3 3M13 15h4"/>'),
    chart: icon('<path d="M3 3v18h18"/><path d="M7 15l4-6 4 3 5-8"/>'),
    doc: icon('<path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6M9 13h6M9 17h6"/>'),
    zap: icon('<path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z"/>'),
    logo: icon('<path d="M12 2l3 7h7l-5.5 4.5L18.5 21 12 16.5 5.5 21l2-7.5L2 9h7z"/>'),
    social: icon('<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.6l6.8-3.8M8.6 13.4l6.8 3.8"/>'),
    cover: icon('<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="10.5" r="1.5"/><path d="M21 15l-5-5-5 5-3-3-3 3"/>'),
    banner: icon('<rect x="2" y="7" width="20" height="10" rx="2"/><path d="M6 11h4M6 14h6"/>'),
    play: icon('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M10 9l5 3-5 3z"/>'),
    card: icon('<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>'),
    flyer: icon('<path d="M4 3h16v18l-4-3-4 3-4-3-4 3V3z"/>'),
    brochure: icon('<path d="M12 3v18M4 4h16v16H4zM8 4v16M16 4v16"/>'),
    poster: icon('<rect x="4" y="2" width="16" height="20" rx="1"/><circle cx="12" cy="9" r="3"/><path d="M7 20l2-4h6l2 4"/>'),
    company: icon('<path d="M3 21h18M6 21V8l6-5 6 5v13M10 21v-6h4v6M9 12h1M14 12h1M9 15h1M14 15h1"/>')
  };

  const services = {
    wp: [
      { icon: 'wp', title: 'WordPress Website Design', desc: 'Clean, modern WordPress sites tailored to your brand and goals.' },
      { icon: 'code', title: 'Custom WordPress Websites', desc: 'Hand-built themes and features when off-the-shelf isn\u2019t enough.' },
      { icon: 'biz', title: 'Business Websites', desc: 'Professional sites that build trust and generate leads.' },
      { icon: 'folder', title: 'Portfolio Websites', desc: 'Showcase-ready sites for creatives and professionals.' },
      { icon: 'cart', title: 'WooCommerce Stores', desc: 'Full online stores with secure checkout and product management.' },
      { icon: 'layers', title: 'Elementor Pro Development', desc: 'Pixel-perfect, drag-and-drop friendly builds in Elementor.' },
      { icon: 'layout', title: 'Landing Pages', desc: 'High-converting single pages built for campaigns and offers.' },
      { icon: 'refresh', title: 'Website Redesign', desc: 'Modernizing outdated sites without losing your SEO equity.' },
      { icon: 'palette', title: 'Theme Customization', desc: 'Tailoring any theme to match your exact brand requirements.' },
      { icon: 'plug', title: 'Plugin Configuration', desc: 'Setting up and fine-tuning the right plugins for your site.' },
      { icon: 'wrench', title: 'Website Maintenance', desc: 'Ongoing updates, backups and monitoring so nothing breaks.' },
      { icon: 'speed', title: 'Speed Optimization', desc: 'Faster load times through caching, image and code optimization.' },
      { icon: 'bug', title: 'Bug Fixes', desc: 'Diagnosing and resolving errors, layout issues and conflicts.' }
    ],
    seo: [
      { icon: 'search', title: 'On-Page SEO', desc: 'Optimizing content, tags and structure for search visibility.' },
      { icon: 'link', title: 'Off-Page SEO', desc: 'Building authority through quality backlinks and outreach.' },
      { icon: 'code', title: 'Technical SEO', desc: 'Fixing crawlability, indexing and site-health issues.' },
      { icon: 'pin', title: 'Local SEO', desc: 'Ranking your business for the customers nearest to you.' },
      { icon: 'key', title: 'Keyword Research', desc: 'Finding the exact terms your customers are searching for.' },
      { icon: 'audit', title: 'SEO Audit', desc: 'A full health check with a prioritized action plan.' },
      { icon: 'console', title: 'Google Search Console', desc: 'Setup, monitoring and fixing issues flagged by Google.' },
      { icon: 'chart', title: 'Google Analytics', desc: 'Tracking setup so you understand exactly how visitors behave.' },
      { icon: 'doc', title: 'Content Optimization', desc: 'Rewriting and structuring content so it ranks and reads well.' },
      { icon: 'zap', title: 'Website Speed Optimization', desc: 'Improving Core Web Vitals for rankings and user experience.' }
    ],
    design: [
      { icon: 'logo', title: 'Logo Design', desc: 'Distinctive marks that anchor your brand identity.' },
      { icon: 'social', title: 'Social Media Design', desc: 'On-brand post templates that keep your feed consistent.' },
      { icon: 'cover', title: 'Facebook Cover', desc: 'Cover designs that make your page look established.' },
      { icon: 'banner', title: 'LinkedIn Banner', desc: 'Professional banners that reinforce your personal brand.' },
      { icon: 'play', title: 'YouTube Thumbnails', desc: 'High-CTR thumbnails designed to earn the click.' },
      { icon: 'card', title: 'Business Cards', desc: 'Print-ready cards that make a strong first impression.' },
      { icon: 'flyer', title: 'Flyers', desc: 'Eye-catching flyers for promotions, events and offers.' },
      { icon: 'brochure', title: 'Brochures', desc: 'Multi-fold brochures that present your business clearly.' },
      { icon: 'poster', title: 'Posters', desc: 'Bold, print-ready posters built to grab attention.' },
      { icon: 'company', title: 'Company Profile Design', desc: 'Polished profile documents for pitches and partnerships.' }
    ]
  };

  Object.entries(services).forEach(([key, items]) => {
    const grid = document.querySelector(`.service-panel[data-panel="${key}"] .service-grid`);
    grid.innerHTML = items.map((s, i) => `
      <div class="service-card" data-reveal data-reveal-delay="${(i % 3) + 1}">
        <div class="num">0${i + 1}</div>
        <div class="service-icon">${svgSet[s.icon]}</div>
        <h4>${s.title}</h4>
        <p>${s.desc}</p>
      </div>`).join('');
  });

  document.querySelectorAll('[data-reveal]').forEach(el => {
    if (!el.classList.contains('in')) revealObserver.observe(el);
  });

  /* ---------------- Services tabs ---------------- */
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const tab = btn.dataset.tab;
      document.querySelectorAll('.service-panel').forEach(p => {
        p.classList.toggle('active', p.dataset.panel === tab);
      });
    });
  });

  /* ============================================================
     PORTFOLIO DATA
     ============================================================ */
  const projects = [
    { cat: 'wordpress', label: 'WordPress', title: 'Modern Business Website', desc: 'A fully custom WordPress build for a consulting firm, focused on clean navigation and fast load times.', tags: ['WordPress', 'Elementor', 'Business'], hue: '#C1ED00' },
    { cat: 'wordpress', label: 'WordPress', title: 'WooCommerce Fashion Store', desc: 'An online store with custom product filtering, secure checkout and mobile-first design.', tags: ['WooCommerce', 'eCommerce'], hue: '#8fb800' },
    { cat: 'wordpress', label: 'WordPress', title: 'Creative Portfolio Site', desc: 'A showcase site for a design studio with smooth transitions and a custom case-study layout.', tags: ['Portfolio', 'Elementor Pro'], hue: '#C1ED00' },
    { cat: 'seo', label: 'SEO', title: 'Local SEO Campaign — Clinic', desc: 'Ranked a local clinic on page 1 for 12 core keywords within 4 months through on-page and local SEO.', tags: ['Local SEO', 'Keyword Research'], hue: '#a5c400' },
    { cat: 'seo', label: 'SEO', title: 'Technical SEO Overhaul', desc: 'Resolved crawl errors, improved Core Web Vitals and restructured site architecture.', tags: ['Technical SEO', 'Audit'], hue: '#C1ED00' },
    { cat: 'seo', label: 'SEO', title: 'Content &amp; Keyword Strategy', desc: 'Built a keyword-mapped content plan that tripled organic traffic in six months.', tags: ['Content SEO', 'Analytics'], hue: '#8fb800' },
    { cat: 'design', label: 'Graphic Design', title: 'Brand Identity &amp; Logo', desc: 'A complete logo and brand mark for a SaaS startup, designed for scalability across platforms.', tags: ['Logo', 'Branding'], hue: '#C1ED00' },
    { cat: 'design', label: 'Graphic Design', title: 'Social Media Kit', desc: 'A cohesive set of Instagram and Facebook post templates for a lifestyle brand.', tags: ['Social Media', 'Templates'], hue: '#a5c400' },
    { cat: 'design', label: 'Graphic Design', title: 'Company Profile &amp; Brochure', desc: 'A print-ready company profile and tri-fold brochure for a construction firm.', tags: ['Print', 'Company Profile'], hue: '#8fb800' }
  ];

  const pGrid = document.getElementById('portfolioGrid');
  pGrid.innerHTML = projects.map((p, i) => `
    <div class="p-card" data-cat="${p.cat}" data-index="${i}" data-reveal data-reveal-delay="${(i % 3) + 1}">
      <div class="p-thumb" style="background:linear-gradient(150deg, ${p.hue}22, #1c1c20 65%)">
        <span class="p-mark">${p.label.toUpperCase()}</span>
        <div class="p-overlay"><span>${icon('<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>')}</span></div>
      </div>
      <div class="p-body">
        <div class="p-cat">${p.label}</div>
        <h4>${p.title}</h4>
        <p>${p.desc}</p>
      </div>
    </div>`).join('');

  document.querySelectorAll('.p-card').forEach(card => {
    card.addEventListener('click', () => openLightbox(projects[card.dataset.index]));
  });
  document.querySelectorAll('[data-reveal]').forEach(el => {
    if (!el.classList.contains('in')) revealObserver.observe(el);
  });

  /* Filters */
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      document.querySelectorAll('.p-card').forEach(card => {
        card.classList.toggle('hide', f !== 'all' && card.dataset.cat !== f);
      });
    });
  });

  /* Lightbox */
  const lightbox = document.getElementById('lightbox');
  function openLightbox(p) {
    document.getElementById('lbThumb').style.background = `linear-gradient(150deg, ${p.hue}22, #1c1c20 65%)`;
    document.getElementById('lbThumb').innerHTML = `<span class="p-mark" style="font-size:22px">${p.label.toUpperCase()}</span>`;
    document.getElementById('lbCat').textContent = p.label;
    document.getElementById('lbTitle').innerHTML = p.title;
    document.getElementById('lbDesc').innerHTML = p.desc;
    document.getElementById('lbTags').innerHTML = p.tags.map(t => `<span>${t}</span>`).join('');
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }
  document.getElementById('lbClose').addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });

  /* ============================================================
     SKILLS (dedicated section)
     ============================================================ */
  const skillsFullData = [
    { name: 'WordPress', level: 96 },
    { name: 'Elementor Pro', level: 94 },
    { name: 'WooCommerce', level: 90 },
    { name: 'HTML', level: 95 },
    { name: 'CSS', level: 92 },
    { name: 'JavaScript', level: 80 },
    { name: 'SEO', level: 92 },
    { name: 'Photoshop', level: 88 },
    { name: 'Canva', level: 93 }
  ];
  const skillsFull = document.getElementById('skillsFull');
  skillsFull.innerHTML = skillsFullData.map((s, i) => `
    <div class="skill-row" data-reveal data-reveal-delay="${(i % 3) + 1}">
      <div class="skill-row-top"><b>${s.name}</b><span>${s.level}%</span></div>
      <div class="skill-track"><div class="skill-fill" data-fill="${s.level}"></div></div>
    </div>`).join('');
  skillsFull.querySelectorAll('.skill-fill').forEach(el => skillObserver.observe(el));
  skillsFull.querySelectorAll('[data-reveal]').forEach(el => revealObserver.observe(el));

  /* ============================================================
     TESTIMONIALS
     ============================================================ */
  const testimonials = [
    { name: 'Sarah Mitchell', role: 'Founder, Bloom Wellness', text: 'Naveed rebuilt our WordPress site from scratch and our page load time dropped by more than half. Communication was clear from day one and the final result looked far more premium than what we had before.' },
    { name: 'James Carter', role: 'CEO, Carter Consulting', text: 'We hired Naveed for SEO and within three months our organic traffic nearly doubled. He explains everything in plain terms and actually delivers on the plan he proposes.' },
    { name: 'Amina Khan', role: 'Marketing Lead, Studio Nine', text: 'The brand identity and social media kit he designed gave our page a completely different level of polish. Fast turnaround and genuinely thoughtful design choices.' },
    { name: 'David Reyes', role: 'Owner, Reyes Home Services', text: 'Our WooCommerce store needed a full redesign and Naveed handled it end to end — design, setup and speed optimization. Sales went up the same month it launched.' },
    { name: 'Fatima Noor', role: 'Director, GreenLeaf Clinic', text: 'Local SEO work got us ranking on the first page for our main keywords. Professional, responsive, and easy to work with throughout the whole project.' }
  ];

  const tSlides = document.getElementById('tSlides');
  const tDots = document.getElementById('tDots');
  tSlides.innerHTML = testimonials.map(t => `
    <div class="t-slide">
      <div class="t-card">
        <svg class="t-quote" viewBox="0 0 24 24" fill="currentColor"><path d="M7 7c-2.8 0-5 2.2-5 5v5h5v-5H5c0-1.1.9-2 2-2V7zm10 0c-2.8 0-5 2.2-5 5v5h5v-5h-2c0-1.1.9-2 2-2V7z"/></svg>
        <p>${t.text}</p>
        <div class="t-person">
          <div class="t-avatar">${t.name.split(' ').map(w => w[0]).join('')}</div>
          <b>${t.name}</b>
          <span>${t.role}</span>
          <div class="t-stars">${'★★★★★'.split('').map(() => icon('<path d="M12 2l3 7h7l-5.5 4.5L18.5 21 12 16.5 5.5 21l2-7.5L2 9h7z"/>')).join('')}</div>
        </div>
      </div>
    </div>`).join('');
  tDots.innerHTML = testimonials.map((_, i) => `<button class="t-dot ${i === 0 ? 'active' : ''}" data-i="${i}"></button>`).join('');

  let tIndex = 0;
  const goTo = (i) => {
    tIndex = (i + testimonials.length) % testimonials.length;
    tSlides.style.transform = `translateX(-${tIndex * 100}%)`;
    document.querySelectorAll('.t-dot').forEach((d, di) => d.classList.toggle('active', di === tIndex));
  };
  document.getElementById('tPrev').addEventListener('click', () => goTo(tIndex - 1));
  document.getElementById('tNext').addEventListener('click', () => goTo(tIndex + 1));
  tDots.querySelectorAll('.t-dot').forEach(d => d.addEventListener('click', () => goTo(parseInt(d.dataset.i, 10))));

  let tAuto = setInterval(() => goTo(tIndex + 1), 6000);
  document.querySelector('.t-slider').addEventListener('mouseenter', () => clearInterval(tAuto));
  document.querySelector('.t-slider').addEventListener('mouseleave', () => { tAuto = setInterval(() => goTo(tIndex + 1), 6000); });

  /* ============================================================
     CONTACT FORM (front-end demo)
     ============================================================ */
  const form = document.getElementById('contactForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('formSuccess').classList.add('show');
    form.reset();
    setTimeout(() => document.getElementById('formSuccess').classList.remove('show'), 6000);
  });

});
