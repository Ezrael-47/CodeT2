const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

// Language: Persian is the default experience.
let currentLanguage = 'fa';
const languageSwitch = $('#languageSwitch');
function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'fa' ? 'rtl' : 'ltr';
  $$('#languageSwitch span').forEach(el => el.textContent = language.toUpperCase());
  $$('#languageSwitch small').forEach(el => el.textContent = language === 'fa' ? 'EN' : 'FA');
  $$('[data-fa][data-en]').forEach(el => {
    const value = el.dataset[language];
    if (value !== undefined) el.innerHTML = value;
  });
  $('#terminalInput').placeholder = language === 'fa' ? 'help / about / stack ...' : 'help / about / stack ...';
}
languageSwitch.addEventListener('click', () => setLanguage(currentLanguage === 'fa' ? 'en' : 'fa'));

// Scroll progress and compact header interactions.
const progress = $('#scrollProgress');
const header = $('.site-header');
const backToTop = $('#backToTop');
function updateScrollUI() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
  header.classList.toggle('scrolled', window.scrollY > 24);
  backToTop.classList.toggle('visible', window.scrollY > 650);
}
window.addEventListener('scroll', updateScrollUI, { passive: true });
updateScrollUI();
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Mobile navigation.
const menuButton = $('#menuButton');
const mainNav = $('#mainNav');
menuButton.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuButton.classList.toggle('active', isOpen);
  menuButton.setAttribute('aria-expanded', String(isOpen));
});
$$('.main-nav a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuButton.classList.remove('active');
  menuButton.setAttribute('aria-expanded', 'false');
}));

// Reveal on scroll.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
$$('.reveal').forEach(el => revealObserver.observe(el));

// Active navigation state.
const sectionLinks = $$('.main-nav a');
const navObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    sectionLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
  });
}, { rootMargin: '-35% 0px -55% 0px' });
['services', 'work', 'lab', 'studio', 'journal', 'about', 'contact'].forEach(id => {
  const section = document.getElementById(id);
  if (section) navObserver.observe(section);
});

// Subtle 3D service-card response; no custom cursor is used.
if (matchMedia('(hover:hover) and (pointer:fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  $$('[data-tilt]').forEach(card => {
    card.addEventListener('pointermove', event => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      card.style.transform = `perspective(900px) rotateY(${x * 4}deg) rotateX(${-y * 4}deg) translateY(-5px)`;
    });
    card.addEventListener('pointerleave', () => card.style.transform = '');
  });
}

// Project filters.
$$('.filter-btn').forEach(button => button.addEventListener('click', () => {
  $$('.filter-btn').forEach(item => item.classList.toggle('active', item === button));
  const filter = button.dataset.filter;
  $$('.project-card').forEach(card => {
    const visible = filter === 'all' || card.dataset.category === filter;
    card.classList.toggle('is-hidden', !visible);
  });
}));

// Case-study modal.
const projectData = [
  {
    fa: { title: 'داشبورد هوشمند داده‌ها', description: 'یک داشبورد مدیریتی با تمرکز بر خوانایی داده، گزارش‌های لحظه‌ای و تصمیم‌گیری سریع. این نمونه، کانسپت یک محصول SaaS برای تیم‌های عملیاتی است.', tags: ['داشبورد', 'طراحی محصول', 'Frontend'] },
    en: { title: 'Intelligent data dashboard', description: 'A management dashboard focused on data clarity, live reporting, and faster decisions. A concept for an operations-focused SaaS product.', tags: ['Dashboard', 'Product design', 'Frontend'] },
    image: 'project-dashboard.jpg', type: 'WEB APP / DASHBOARD'
  },
  {
    fa: { title: 'اپلیکیشن همراه', description: 'یک تجربه موبایلی مینیمال برای مدیریت کارهای روزمره، اعلان‌های هوشمند و دسترسی سریع به اطلاعات مهم.', tags: ['اپلیکیشن', 'UI/UX', 'Mobile'] },
    en: { title: 'Companion mobile app', description: 'A minimal mobile experience for daily tasks, smart notifications, and quick access to essential information.', tags: ['App', 'UI/UX', 'Mobile'] },
    image: 'project-mobile.jpg', type: 'MOBILE / PRODUCT'
  },
  {
    fa: { title: 'فروشگاه آنلاین نسل جدید', description: 'کانسپت فروشگاهی با مسیر خرید ساده، طراحی واکنش‌گرا و تجربه‌ای روان برای مرور و انتخاب محصول.', tags: ['فروشگاه', 'E-commerce', 'Web'] },
    en: { title: 'Next-gen online store', description: 'An e-commerce concept with a clear purchase journey, responsive design, and a smooth product discovery experience.', tags: ['E-commerce', 'Web', 'UX'] },
    image: 'project-store.jpg', type: 'WEB / E-COMMERCE'
  },
  {
    fa: { title: 'هویت دیجیتال محصول', description: 'یک کانسپت بصری برای محصول دیجیتال؛ ترکیبی از زبان بصری منسجم، عناصر سه‌بعدی و تجربه کاربری مدرن.', tags: ['هویت دیجیتال', 'استراتژی', 'Visual'] },
    en: { title: 'Digital product identity', description: 'A visual concept for a digital product, combining a consistent visual language, 3D elements, and a modern user experience.', tags: ['Digital identity', 'Strategy', 'Visual'] },
    image: 'project-identity.jpg', type: 'BRAND / DIGITAL'
  },
  {
    fa: { title: 'محیط توسعه اختصاصی', description: 'یک محیط توسعه مفهومی برای مدیریت فایل‌ها، اجرای کد و مشاهده سریع خروجی در یک فضای یکپارچه.', tags: ['Developer tools', 'Workflow', 'IDE'] },
    en: { title: 'Custom developer workspace', description: 'A developer workspace concept for managing files, running code, and previewing output in one integrated environment.', tags: ['Developer tools', 'Workflow', 'IDE'] },
    image: 'project-editor.jpg', type: 'DEVELOPER TOOLS'
  },
  {
    fa: { title: 'سامانه مدیریت کد', description: 'کانسپت یک فضای کاری برای همکاری تیمی، مدیریت نسخه‌ها و نگهداری ساختار پروژه‌های نرم‌افزاری.', tags: ['Engineering', 'Git', 'Collaboration'] },
    en: { title: 'Code management workspace', description: 'A concept workspace for team collaboration, version management, and maintaining software project structure.', tags: ['Engineering', 'Git', 'Collaboration'] },
    image: 'code-editor.jpg', type: 'FRONTEND / ENGINEERING'
  },
  {
    fa: { title: 'پلتفرم تجربه بازی', description: 'یک کانسپت برای تجربه بازی آنلاین با رابط کاربری پرانرژی، داشبورد بازیکن و مسیرهای تعاملی.', tags: ['Gaming', 'Platform', 'Interaction'] },
    en: { title: 'Gaming experience platform', description: 'A concept for an online gaming experience with an energetic interface, player dashboard, and interactive journeys.', tags: ['Gaming', 'Platform', 'Interaction'] },
    image: 'project-gaming.jpg', type: 'GAMING / PLATFORM'
  },
  {
    fa: { title: 'هویت سه‌بعدی محصول', description: 'مطالعه‌ای بصری برای نمایش یک محصول دیجیتال با متریال شیشه‌ای، نورپردازی سینمایی و عمق سه‌بعدی.', tags: ['3D', 'Digital identity', 'Visual'] },
    en: { title: '3D product identity', description: 'A visual study for a digital product using glass materials, cinematic lighting, and dimensional depth.', tags: ['3D', 'Digital identity', 'Visual'] },
    image: 'project-3d.jpg', type: '3D / DIGITAL IDENTITY'
  },
  {
    fa: { title: 'استودیوی توسعه یکپارچه', description: 'محیطی مفهومی برای نمایش هم‌زمان کد، ترمینال و پیش‌نمایش محصول در یک گردش‌کار یکپارچه.', tags: ['IDE', 'Workflow', 'Developer tools'] },
    en: { title: 'Integrated developer studio', description: 'A concept environment for code, terminal, and product preview in one integrated workflow.', tags: ['IDE', 'Workflow', 'Developer tools'] },
    image: 'project-workspace.jpg', type: 'IDE / WORKSPACE'
  }
];
const projectModal = $('#projectModal');
let lastFocusedProject = null;
function openProject(index) {
  const item = projectData[index];
  if (!item) return;
  const copy = item[currentLanguage];
  $('#modalImage').src = item.image;
  $('#modalImage').alt = copy.title;
  $('#modalType').textContent = item.type;
  $('#modalTitle').textContent = copy.title;
  $('#modalDescription').textContent = copy.description;
  $('#modalTags').innerHTML = copy.tags.map(tag => `<span>${tag}</span>`).join('');
  lastFocusedProject = document.activeElement;
  projectModal.classList.add('open');
  projectModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => $('.modal-close').focus());
}
function closeProject() {
  projectModal.classList.remove('open');
  projectModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (lastFocusedProject && typeof lastFocusedProject.focus === 'function') lastFocusedProject.focus();
}
$$('.project-card').forEach(card => {
  card.addEventListener('click', () => openProject(Number(card.dataset.project)));
  card.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openProject(Number(card.dataset.project)); }
  });
});
$$('[data-close-modal]').forEach(el => el.addEventListener('click', closeProject));
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeProject(); });

// Live HTML / CSS / JS playground.
const playgroundSnippets = {
  html: `<div class="demo-card">\n  <span class="demo-label">CODET / PLAYGROUND</span>\n  <h1>ایده را <em>بساز.</em></h1>\n  <p>از یک خط کد شروع کن.</p>\n  <button onclick="this.textContent='عالی شد! ✓'">شروع کن ↗</button>\n</div>`,
  css: `body {\n  margin: 0;\n  min-height: 100vh;\n  display: grid;\n  place-items: center;\n  background: #071d22;\n  font-family: sans-serif;\n}\n.demo-card {\n  padding: 38px;\n  border-radius: 24px;\n  background: #f3efe4;\n  color: #071d22;\n}\n.demo-card em { color: #009d98; }`,
  js: `const button = document.querySelector('button');\nbutton?.addEventListener('click', () => {\n  button.textContent = 'عالی شد! ✓';\n});\n\nconsole.log('CodeT playground ready');`
};
let activeEditorLanguage = null;
const editor = $('#codeEditor');
const lineNumbers = $('#lineNumbers');
function updateLineNumbers() {
  const count = Math.max(1, editor.value.split('\n').length);
  lineNumbers.innerHTML = Array.from({ length: count }, (_, i) => i + 1).join('<br>');
}
function selectEditorLanguage(language) {
  if (activeEditorLanguage) playgroundSnippets[activeEditorLanguage] = editor.value;
  activeEditorLanguage = language;
  editor.value = playgroundSnippets[language];
  $('#editorFile').textContent = language === 'html' ? 'index.html' : language === 'css' ? 'style.css' : 'script.js';
  $('#editorLanguage').textContent = language.toUpperCase();
  $$('.editor-tab').forEach(tab => tab.classList.toggle('active', tab.dataset.lang === language));
  updateLineNumbers();
  runPreview();
}
function runPreview() {
  const htmlCode = activeEditorLanguage === 'html' ? editor.value : playgroundSnippets.html;
  const cssCode = activeEditorLanguage === 'css' ? editor.value : playgroundSnippets.css;
  const jsCode = activeEditorLanguage === 'js' ? editor.value : playgroundSnippets.js;
  const safeJs = jsCode.replace(/<\/script/gi, '<\\/script');
  const documentSource = `<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${cssCode}\n*{box-sizing:border-box}button{cursor:pointer}</style></head><body>${htmlCode}<script>${safeJs}<\/script></body></html>`;
  $('#codePreview').srcdoc = documentSource;
}
$$('.editor-tab').forEach(tab => tab.addEventListener('click', () => selectEditorLanguage(tab.dataset.lang)));
editor.addEventListener('input', updateLineNumbers);
editor.addEventListener('keydown', event => {
  if (event.key === 'Tab') {
    event.preventDefault();
    const start = editor.selectionStart, end = editor.selectionEnd;
    editor.setRangeText('  ', start, end, 'end');
    updateLineNumbers();
  }
  if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') runPreview();
});
$('#runCode').addEventListener('click', runPreview);
$('#refreshPreview').addEventListener('click', runPreview);
$('#copyEditor').addEventListener('click', async () => {
  const button = $('#copyEditor');
  try { await navigator.clipboard.writeText(editor.value); button.textContent = 'کپی شد ✓'; }
  catch { editor.select(); button.textContent = 'انتخاب شد'; }
  setTimeout(() => button.textContent = currentLanguage === 'fa' ? 'کپی کد' : 'Copy code', 1400);
});
selectEditorLanguage('html');

// Tiny terminal with a handful of useful commands.
const terminalOutput = $('#terminalOutput');
const terminalInput = $('#terminalInput');
const terminalResponses = {
  help: ['دستورهای موجود:', 'help  about  stack  projects  services  contact  clear  date'],
  about: ['CodeT — استودیوی طراحی و توسعه دیجیتال', 'Build / Design / Develop / Launch'],
  stack: ['HTML  CSS  JavaScript  React  Node.js  Python  Docker  Git'],
  projects: ['Dashboard / Mobile App / E-commerce / 3D Identity / Developer Workspace', 'برای دیدن جزئیات، به بخش نمونه‌کارها برو.'],
  services: ['Web Development / UI-UX / Mobile / DevOps / Motion / Product Strategy'],
  contact: ['hello@codet.studio', 'برای شروع همکاری از بخش تماس استفاده کن.'],
  date: [new Date().toLocaleDateString('fa-IR')],
  whoami: ['codet / creative developer / problem solver'],
  clear: []
};
$('#terminalForm').addEventListener('submit', event => {
  event.preventDefault();
  const command = terminalInput.value.trim().toLowerCase();
  if (!command) return;
  if (command === 'clear') terminalOutput.innerHTML = '';
  else {
    const result = terminalResponses[command] || [`دستور «${command}» پیدا نشد.`, 'برای دیدن دستورها، help را وارد کن.'];
    const block = document.createElement('div');
    block.className = 'terminal-command';
    const prompt = document.createElement('p'); prompt.innerHTML = `<span class="terminal-muted">codet ❯</span> ${escapeHTML(command)}`;
    block.appendChild(prompt);
    result.forEach(line => { const p = document.createElement('p'); p.textContent = line; block.appendChild(p); });
    terminalOutput.appendChild(block);
  }
  terminalInput.value = '';
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
});
function escapeHTML(value) { return value.replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char])); }

// Count-up metrics.
const countObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const target = entry.target;
    const end = Number(target.dataset.count);
    const start = performance.now();
    const duration = 1500;
    const formatter = new Intl.NumberFormat(currentLanguage === 'fa' ? 'fa-IR' : 'en-US');
    function tick(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 4);
      target.textContent = formatter.format(Math.round(end * eased)) + (end === 100 ? '%' : '+');
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    countObserver.unobserve(target);
  });
}, { threshold: .6 });
$$('[data-count]').forEach(el => countObserver.observe(el));

// Optional synthesized ambient pad. It starts only after the user presses the sound button.
let audioContext = null;
let ambientNodes = [];
let soundIsPlaying = false;
const soundSwitch = $('#soundSwitch');
function startAmbient() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return false;
  audioContext = audioContext || new AudioContextClass();
  if (audioContext.state === 'suspended') audioContext.resume();
  const master = audioContext.createGain();
  master.gain.value = .025;
  master.connect(audioContext.destination);
  [55, 82.4, 110, 164.8].forEach((frequency, index) => {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = index === 1 ? 'sine' : 'triangle';
    oscillator.frequency.value = frequency;
    gain.gain.value = [0.35, 0.18, 0.1, 0.07][index];
    oscillator.connect(gain); gain.connect(master); oscillator.start();
    ambientNodes.push({ oscillator, gain, master });
  });
  return true;
}
function stopAmbient() {
  ambientNodes.forEach(node => { try { node.oscillator.stop(); } catch (_) {} });
  ambientNodes = [];
}
soundSwitch.addEventListener('click', () => {
  if (!soundIsPlaying) soundIsPlaying = startAmbient();
  else { stopAmbient(); soundIsPlaying = false; }
  soundSwitch.classList.toggle('playing', soundIsPlaying);
  soundSwitch.setAttribute('aria-label', soundIsPlaying ? 'خاموش کردن موسیقی' : 'روشن کردن موسیقی');
});

// Current year and initial language.
$('#year').textContent = new Date().getFullYear();
setLanguage('fa');
