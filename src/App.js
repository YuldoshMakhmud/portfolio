import { useState, useCallback } from 'react';
import './App.css';

// ========= JERSEY LEGO BUILDER =========
const JCOLS = 14;
const JROWS = 28;

// [leftCol, rightCol] inclusive per row — jersey silhouette
const JERSEY_SHAPE = [
  [4,  9],  // 0  collar (narrow)
  [2, 11],  // 1  shoulders
  [0, 13],  // 2  sleeves (full width)
  [0, 13],  // 3  sleeves
  [0, 13],  // 4  sleeves
  [3, 10],  // 5  body start
  [3, 10],  // 6
  [3, 10],  // 7
  [3, 10],  // 8
  [3, 10],  // 9
  [3, 10],  // 10
  [3, 10],  // 11
  [3, 10],  // 12
  [3, 10],  // 13
  [3, 10],  // 14
  [3, 10],  // 15
  [3, 10],  // 16
  [3, 10],  // 17
  [3, 10],  // 18
  [3, 10],  // 19
  [3, 10],  // 20
  [3, 10],  // 21
  [3, 10],  // 22
  [3, 10],  // 23
  [3, 10],  // 24
  [3, 10],  // 25
  [3, 10],  // 26
  [2, 11],  // 27 hem
];

function jerseySection(r) {
  if (r === 0) return 'collar';
  if (r <= 1) return 'shoulder';
  if (r <= 4) return 'sleeve';
  if (r === JROWS - 1 || r === JROWS - 2) return 'hem';
  return 'body';
}

function getJerseyCell(r, c) {
  if (r < 0 || r >= JROWS) return 'bg';
  const shape = JERSEY_SHAPE[r];
  if (!shape || c < shape[0] || c > shape[1]) return 'bg';
  return jerseySection(r);
}

// ========= TEAMS =========
const TEAMS = [
  {
    id: 'uz',
    flag: '🇺🇿',
    names: { uz: "O'zbekiston", en: 'Uzbekistan', ko: '우즈베키스탄' },
    sub: { uz: 'Milliy terma jamoasi', en: 'National team', ko: '우즈베키스탄 국가대표' },
    // Pure white jersey
    initColor: (r, c, section) => {
      return '#ffffff';
    },
  },
  {
    id: 'en',
    flag: '🇺🇸',
    names: { uz: 'AQSh', en: 'USA', ko: '미국' },
    sub: { uz: 'Uy egasi 2026', en: 'Host Nation 2026', ko: '2026 개최국' },
    // White base, red+blue accents
    initColor: (r, c, section) => {
      if (section === 'collar') return '#cc2200';
      if (section === 'sleeve') return '#1b4fd8';
      // Vertical red stripes on body (every 3rd col from left)
      if ((c - 3) % 3 === 0) return '#cc2200';
      return '#f5f5f5';
    },
  },
  {
    id: 'ko',
    flag: '🇰🇷',
    names: { uz: 'Janubiy Koreya', en: 'South Korea', ko: '대한민국' },
    sub: { uz: 'WC 2026', en: 'WC 2026', ko: '2026 월드컵' },
    // All red, dark collar
    initColor: (r, c, section) => {
      if (section === 'collar') return '#7a0010';
      return '#cc0011';
    },
  },
];

const PAINT_COLORS = [
  '#f5f5f5', '#111111', '#f0a500',
  '#1b4fd8', '#0a2060', '#00bcd4',
  '#cc0011', '#cc2200', '#ff6b00',
  '#1a6e3a', '#9c27b0', '#daa520',
];

// ========= STORAGE =========
function initAllGrids() {
  const result = {};
  for (const team of TEAMS) {
    try {
      const s = localStorage.getItem(`jersey-${team.id}-v3`);
      if (s) {
        const p = JSON.parse(s);
        if (p.length === JROWS && p[0].length === JCOLS) { result[team.id] = p; continue; }
      }
    } catch (e) {}
    result[team.id] = Array.from({ length: JROWS }, (_, r) =>
      Array.from({ length: JCOLS }, (_, c) => {
        const section = getJerseyCell(r, c);
        if (section === 'bg') return null;
        return team.initColor(r, c, section);
      })
    );
  }
  return result;
}

function saveGrid(id, grid) {
  try { localStorage.setItem(`jersey-${id}-v1`, JSON.stringify(grid)); } catch (e) {}
}

// ========= TRANSLATIONS =========
const t = {
  uz: {
    badge: '🇺🇿 Uzbekiston · 🇰🇷 Koreyada ham',
    heroTitle1: 'Yuldoshev', heroTitle2: 'Makhmud',
    heroDesc: "Flutter va React ishlab chiquvchisi. Daegu universitetini tugatgan. Google Play'da 3 ta ilova nashr etilgan.",
    btnProjects: "Loyihalarim →", btnContact: "Bog'lanish",
    navSkills: "Ko'nikmalar", navProjects: "Loyihalar", navWC: "⚽ WC 2026", navEdu: "Ta'lim", navContact: "Aloqa",
    skillsLabel: "Ko'nikmalar", skillsTitle1: "Men nima", skillsTitle2: "bilaman",
    projectsLabel: "Loyihalar", projectsTitle1: "Google Play'dagi", projectsTitle2: "ilovalarim",
    eduLabel: "Ta'lim", eduTitle1: "Mening", eduTitle2: "yo'lim",
    contactLabel: "Aloqa", contactTitle1: "Bog'", contactTitle2: "lanish",
    contactText: "Yangi loyiha, hamkorlik yoki shunchaki salom demoqchimisiz? Xabar yuboring — albatta javob beraman.",
    footerRight: "🇺🇿 Uzbekiston · Flutter & React Dev",
    jLabel: "⚽ FIFA World Cup 2026 · LEGO Jersey Builder",
    jTitle1: "Milliy", jTitle2: "formalar!",
    jDesc: "Rang tanlang va milliy forma g'ishtlarini bo'yang. Har bir tashrif buyuruvchi o'z izini qoldira oladi!",
    jColorLabel: "Rang:", jReset: "Tiklash",
    jNote: "* Brauzeringizda saqlanadi",
    projectLink: "Google Play'da ko'rish ↗",
    projects: [
      { platform: 'Android Ilova · Google Play', name: "Uncho'n — Prava", desc: "Haydovchilik guvohnomasi uchun test va o'quv platformasi. Flutter bilan yaratilgan." },
      { platform: 'Android Ilova · Google Play', name: 'Ovchi App', desc: "Ov qiluvchilar uchun maxsus mobil ilova. Flutter bilan ishlab chiqilgan." },
      { platform: 'Android Ilova · Google Play', name: 'M Cosmetics Shop', desc: "Mumtoza Shop — kosmetika mahsulotlari uchun onlayn do'kon ilovasi." },
    ],
    education: [
      { icon: '🎓', year: '졸업 · Daegu, Janubiy Koreya', title: 'Daegu University', sub: 'Tourism Management (Turizm)' },
      { icon: '📚', year: 'Online · Udemy', title: 'React & Flutter Kurslari', sub: 'JavaScript, Dart, Flutter, React JS' },
    ],
    skills: [
      { icon: '⚛️', name: 'React JS', level: "O'rta daraja" },
      { icon: '🎯', name: 'Flutter', level: "O'rta daraja" },
      { icon: '🎨', name: 'Dart', level: "O'rta daraja" },
      { icon: '🟨', name: 'JavaScript', level: "O'rta daraja" },
      { icon: '🔀', name: 'Git', level: "O'rta daraja" },
      { icon: '📱', name: 'Mobil Dasturlash', level: 'Android' },
    ],
  },
  en: {
    badge: '🇺🇿 Uzbekistan · 🇰🇷 Based in Korea',
    heroTitle1: 'Yuldoshev', heroTitle2: 'Makhmud',
    heroDesc: 'Flutter & React developer. Graduated from Daegu University. 3 apps published on Google Play.',
    btnProjects: 'My Projects →', btnContact: 'Contact',
    navSkills: 'Skills', navProjects: 'Projects', navWC: '⚽ WC 2026', navEdu: 'Education', navContact: 'Contact',
    skillsLabel: 'Skills', skillsTitle1: 'What I', skillsTitle2: 'know',
    projectsLabel: 'Projects', projectsTitle1: 'My apps on', projectsTitle2: 'Google Play',
    eduLabel: 'Education', eduTitle1: 'My', eduTitle2: 'journey',
    contactLabel: 'Contact', contactTitle1: 'Get in', contactTitle2: 'touch',
    contactText: 'New project, collaboration, or just want to say hello? Send a message — I always reply.',
    footerRight: '🇺🇿 Uzbekistan · Flutter & React Dev',
    jLabel: '⚽ FIFA World Cup 2026 · LEGO Jersey Builder',
    jTitle1: 'Build the', jTitle2: 'jerseys!',
    jDesc: 'Pick a color and paint the national team jerseys brick by brick. Every visitor can leave their mark!',
    jColorLabel: 'Color:', jReset: 'Reset',
    jNote: '* Saved in your browser',
    projectLink: 'View on Google Play ↗',
    projects: [
      { platform: 'Android App · Google Play', name: "Uncho'n — Driving Test", desc: 'A learning platform for driving license exams. Built with Flutter.' },
      { platform: 'Android App · Google Play', name: 'Ovchi App', desc: 'A specialized mobile app for hunters. Developed with Flutter.' },
      { platform: 'Android App · Google Play', name: 'M Cosmetics Shop', desc: 'Mumtoza Shop — an online store app for cosmetics products.' },
    ],
    education: [
      { icon: '🎓', year: 'Graduated · Daegu, South Korea', title: 'Daegu University', sub: 'Tourism Management' },
      { icon: '📚', year: 'Online · Udemy', title: 'React & Flutter Courses', sub: 'JavaScript, Dart, Flutter, React JS' },
    ],
    skills: [
      { icon: '⚛️', name: 'React JS', level: 'Intermediate' },
      { icon: '🎯', name: 'Flutter', level: 'Intermediate' },
      { icon: '🎨', name: 'Dart', level: 'Intermediate' },
      { icon: '🟨', name: 'JavaScript', level: 'Intermediate' },
      { icon: '🔀', name: 'Git', level: 'Intermediate' },
      { icon: '📱', name: 'Mobile Dev', level: 'Android' },
    ],
  },
  ko: {
    badge: '🇺🇿 우즈베키스탄 · 🇰🇷 한국 거주 중',
    heroTitle1: '율도셰프', heroTitle2: '마흐무드',
    heroDesc: 'Flutter & React 개발자. 대구대학교 졸업. 구글 플레이에 앱 3개 출시.',
    btnProjects: '프로젝트 보기 →', btnContact: '연락하기',
    navSkills: '기술', navProjects: '프로젝트', navWC: '⚽ WC 2026', navEdu: '학력', navContact: '연락처',
    skillsLabel: '기술 스택', skillsTitle1: '내가 할 수', skillsTitle2: '있는 것',
    projectsLabel: '프로젝트', projectsTitle1: '구글 플레이에', projectsTitle2: '출시된 앱',
    eduLabel: '학력 및 교육', eduTitle1: '나의', eduTitle2: '여정',
    contactLabel: '연락처', contactTitle1: '연락', contactTitle2: '하기',
    contactText: '새 프로젝트, 협업 또는 그냥 인사라도 하고 싶으신가요? 메시지를 보내주세요 — 꼭 답장드리겠습니다.',
    footerRight: '🇺🇿 우즈베키스탄 · Flutter & React 개발자',
    jLabel: '⚽ FIFA 월드컵 2026 · 레고 유니폼 빌더',
    jTitle1: '유니폼을', jTitle2: '완성하세요!',
    jDesc: '색을 선택하고 국가대표 유니폼을 레고 브릭으로 색칠해 보세요. 방문자라면 누구나 흔적을 남길 수 있어요!',
    jColorLabel: '색상:', jReset: '초기화',
    jNote: '* 브라우저에 저장됩니다',
    projectLink: '구글 플레이에서 보기 ↗',
    projects: [
      { platform: '안드로이드 앱 · 구글 플레이', name: "Uncho'n — 운전면허", desc: '운전면허 시험 학습 플랫폼. Flutter로 개발.' },
      { platform: '안드로이드 앱 · 구글 플레이', name: '오브치 앱', desc: '사냥꾼을 위한 전문 모바일 앱. Flutter로 개발.' },
      { platform: '안드로이드 앱 · 구글 플레이', name: 'M 코스메틱 샵', desc: '뭄토자샵 — 화장품 온라인 쇼핑 앱.' },
    ],
    education: [
      { icon: '🎓', year: '졸업 · 대구, 한국', title: '대구대학교', sub: '관광학과 (Tourism Management)' },
      { icon: '📚', year: '온라인 · Udemy', title: 'React & Flutter 강의', sub: 'JavaScript, Dart, Flutter, React JS' },
    ],
    skills: [
      { icon: '⚛️', name: 'React JS', level: '중급' },
      { icon: '🎯', name: 'Flutter', level: '중급' },
      { icon: '🎨', name: 'Dart', level: '중급' },
      { icon: '🟨', name: 'JavaScript', level: '중급' },
      { icon: '🔀', name: 'Git', level: '중급' },
      { icon: '📱', name: '모바일 개발', level: 'Android' },
    ],
  },
};

const projectLinks = [
  'https://play.google.com/store/apps/details?id=com.prava.unchonapp',
  'https://play.google.com/store/apps/details?id=uz.yuldoshev.ovchi',
  'https://play.google.com/store/apps/details?id=uz.mumtozashop.mcosmetics',
];

// ========= LANG SWITCHER =========
const langConfig = [
  { code: 'uz', label: 'UZ', flag: '🇺🇿', brickClass: 'brick-gold' },
  { code: 'en', label: 'EN', flag: '🇺🇸', brickClass: 'brick-blue' },
  { code: 'ko', label: 'KO', flag: '🇰🇷', brickClass: 'brick-red' },
];

function LangSwitcher({ lang, setLang }) {
  const [animKey, setAnimKey] = useState(null);
  const handleClick = (code) => {
    if (code === lang) return;
    setAnimKey(code);
    setLang(code);
    setTimeout(() => setAnimKey(null), 500);
  };
  return (
    <div className="lang-switcher">
      {langConfig.map((l) => (
        <button key={l.code}
          className={`lang-brick ${l.brickClass} ${lang === l.code ? 'lang-active' : ''} ${animKey === l.code ? 'lang-build' : ''}`}
          onClick={() => handleClick(l.code)}>
          <span className="lang-flag">{l.flag}</span>
          <span className="lang-code">{l.label}</span>
        </button>
      ))}
    </div>
  );
}

// ========= JERSEY GRID =========
function JerseyGrid({ team, grid, selectedColor, animating, onCellClick, lang }) {
  const defaultGrid = (() => {
    return Array.from({ length: JROWS }, (_, r) =>
      Array.from({ length: JCOLS }, (_, c) => {
        const section = getJerseyCell(r, c);
        if (section === 'bg') return null;
        return team.initColor(r, c, section);
      })
    );
  })();

  return (
    <div className="jersey-item">
      <div className="jersey-header">
        <span className="jersey-flag">{team.flag}</span>
        <div>
          <div className="jersey-name">{team.names[lang]}</div>
          <div className="jersey-sub">{team.sub[lang]}</div>
        </div>
      </div>

      <div className="jersey-grid">
        {Array.from({ length: JROWS }, (_, r) =>
          Array.from({ length: JCOLS }, (_, c) => {
            const section = getJerseyCell(r, c);
            if (section === 'bg') return <div key={`${r}-${c}`} className="j-cell j-bg" />;
            const color = (grid && grid[r] && grid[r][c]) || defaultGrid[r][c];
            const animKey = `${team.id}-${r}-${c}`;
            return (
              <div key={`${r}-${c}`}
                className={`j-cell j-on ${animating.has(animKey) ? 'j-anim' : ''}`}
                style={{ background: color }}
                onClick={() => onCellClick(team.id, r, c)}
              />
            );
          })
        )}
      </div>
    </div>
  );
}

// ========= JERSEY BUILDER SECTION =========
function JerseyBuilder({ tr, lang }) {
  const [grids, setGrids] = useState(initAllGrids);
  const [selectedColor, setSelectedColor] = useState('#1b4fd8');
  const [animating, setAnimating] = useState(new Set());

  const onCellClick = useCallback((teamId, r, c) => {
    const section = getJerseyCell(r, c);
    if (section === 'bg') return;

    setGrids(prev => {
      const next = { ...prev, [teamId]: prev[teamId].map(row => [...row]) };
      const team = TEAMS.find(t => t.id === teamId);
      const defaultColor = team.initColor(r, c, section);
      next[teamId][r][c] = next[teamId][r][c] === selectedColor ? defaultColor : selectedColor;
      saveGrid(teamId, next[teamId]);
      return next;
    });

    const key = `${teamId}-${r}-${c}`;
    setAnimating(prev => new Set([...prev, key]));
    setTimeout(() => setAnimating(prev => { const n = new Set(prev); n.delete(key); return n; }), 420);
  }, [selectedColor]);

  const resetTeam = (teamId) => {
    const team = TEAMS.find(t => t.id === teamId);
    const fresh = Array.from({ length: JROWS }, (_, r) =>
      Array.from({ length: JCOLS }, (_, c) => {
        const section = getJerseyCell(r, c);
        if (section === 'bg') return null;
        return team.initColor(r, c, section);
      })
    );
    setGrids(prev => ({ ...prev, [teamId]: fresh }));
    saveGrid(teamId, fresh);
  };

  return (
    <section className="jersey-section" id="worldcup">
      <div className="jersey-section-header">
        <div>
          <div className="section-label">{tr.jLabel}</div>
          <h2 className="section-title">{tr.jTitle1} <span>{tr.jTitle2}</span></h2>
          <p className="j-desc">{tr.jDesc}</p>
        </div>
      </div>

      {/* Color picker */}
      <div className="j-picker-row">
        <span className="j-picker-label">{tr.jColorLabel}</span>
        <div className="j-color-picker">
          {PAINT_COLORS.map(col => (
            <button key={col}
              className={`j-color-opt ${selectedColor === col ? 'j-color-active' : ''}`}
              style={{ background: col, border: col === '#f5f5f5' || col === '#f0a500' || col === '#daa520' ? '1px solid #333' : 'none' }}
              onClick={() => setSelectedColor(col)}
            />
          ))}
        </div>
        <div className="j-preview" style={{ background: selectedColor, border: selectedColor === '#f5f5f5' ? '1px solid #333' : 'none' }} />
      </div>

      {/* Jerseys */}
      <div className="jerseys-wrap">
        {TEAMS.map(team => (
          <div key={team.id} className="jersey-col">
            <JerseyGrid
              team={team}
              grid={grids[team.id]}
              selectedColor={selectedColor}
              animating={animating}
              onCellClick={onCellClick}
              lang={lang}
            />
            <button className="j-reset-btn" onClick={() => resetTeam(team.id)}>{tr.jReset}</button>
          </div>
        ))}
      </div>

      <div className="j-note">{tr.jNote}</div>
    </section>
  );
}

// ========= LEGO DECO =========
function LegoBricks() {
  const bricks = ['brick-gold', 'brick-blue', 'brick-dark', 'brick-gold', 'brick-red', 'brick-blue', 'brick-green', 'brick-dark'];
  return (
    <div className="lego-row">
      {bricks.map((cls, i) => (
        <div key={i} className={`lego-brick ${cls}`} style={{ animationDelay: `${i * 0.08}s` }} />
      ))}
    </div>
  );
}

function Navbar({ lang, setLang, tr }) {
  return (
    <nav className="navbar">
      <div className="nav-logo">YM.DEV</div>
      <ul className="nav-links">
        <li><a href="#skills">{tr.navSkills}</a></li>
        <li><a href="#projects">{tr.navProjects}</a></li>
        <li><a href="#worldcup">{tr.navWC}</a></li>
        <li><a href="#education">{tr.navEdu}</a></li>
        <li><a href="#contact">{tr.navContact}</a></li>
      </ul>
      <LangSwitcher lang={lang} setLang={setLang} />
    </nav>
  );
}

function Hero({ tr }) {
  return (
    <section className="hero" id="home">
      <div className="hero-bg-pattern" />
      <div className="hero-content">
        <div className="hero-badge">{tr.badge}</div>
        <h1>{tr.heroTitle1}<br /><span>{tr.heroTitle2}</span></h1>
        <p className="hero-desc">{tr.heroDesc}</p>
        <div className="hero-btns">
          <a href="#projects" className="btn-primary">{tr.btnProjects}</a>
          <a href="#contact" className="btn-secondary">{tr.btnContact}</a>
        </div>
        <LegoBricks />
      </div>
    </section>
  );
}

function Skills({ tr }) {
  return (
    <section className="skills-section" id="skills">
      <div className="section-label">⬡ {tr.skillsLabel}</div>
      <h2 className="section-title">{tr.skillsTitle1} <span>{tr.skillsTitle2}</span></h2>
      <div className="skills-grid">
        {tr.skills.map((s, i) => (
          <div key={i} className="skill-brick">
            <span className="skill-icon">{s.icon}</span>
            <div className="skill-name">{s.name}</div>
            <div className="skill-level">{s.level}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Projects({ tr }) {
  return (
    <section id="projects">
      <div className="section-label">⬡ {tr.projectsLabel}</div>
      <h2 className="section-title">{tr.projectsTitle1} <span>{tr.projectsTitle2}</span></h2>
      <div className="projects-grid">
        {tr.projects.map((p, i) => (
          <div key={i} className="project-card">
            <div className="project-platform">{p.platform}</div>
            <div className="project-name">{p.name}</div>
            <p className="project-desc">{p.desc}</p>
            <div className="project-tags">
              {['Flutter', 'Dart', i === 2 ? 'E-commerce' : 'Android'].map((tag, j) => (
                <span key={j} className="tag">{tag}</span>
              ))}
            </div>
            <a href={projectLinks[i]} className="project-link" target="_blank" rel="noreferrer">
              {tr.projectLink}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

function Education({ tr }) {
  return (
    <section className="education-section" id="education">
      <div className="section-label">⬡ {tr.eduLabel}</div>
      <h2 className="section-title">{tr.eduTitle1} <span>{tr.eduTitle2}</span></h2>
      <div className="edu-cards">
        {tr.education.map((e, i) => (
          <div key={i} className="edu-card">
            <div className="edu-icon">{e.icon}</div>
            <div>
              <div className="edu-year">{e.year}</div>
              <div className="edu-title">{e.title}</div>
              <div className="edu-sub">{e.sub}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact({ tr }) {
  return (
    <section className="contact-section" id="contact">
      <div className="section-label">⬡ {tr.contactLabel}</div>
      <h2 className="section-title">{tr.contactTitle1}<span>{tr.contactTitle2}</span></h2>
      <div className="contact-inner">
        <p className="contact-text">{tr.contactText}</p>
        <div className="contact-links">
          <a href="mailto:yuldoshevcoder@gmail.com" className="contact-link">📧 Email</a>
          <a href="https://github.com/YuldoshMakhmud" className="contact-link" target="_blank" rel="noreferrer">🐙 GitHub</a>
          <a href="https://t.me/Lifetime06" className="contact-link" target="_blank" rel="noreferrer">✈️ Telegram</a>
        </div>
      </div>
    </section>
  );
}

function Footer({ tr }) {
  return (
    <footer>
      <div>© 2026 <span>Yuldoshev Makhmud</span></div>
      <div>{tr.footerRight}</div>
    </footer>
  );
}

function App() {
  const [lang, setLang] = useState('uz');
  const tr = t[lang];
  return (
    <div className={`app lang-${lang}`}>
      <Navbar lang={lang} setLang={setLang} tr={tr} />
      <Hero tr={tr} />
      <Skills tr={tr} />
      <Projects tr={tr} />
      <JerseyBuilder tr={tr} lang={lang} />
      <Education tr={tr} />
      <Contact tr={tr} />
      <Footer tr={tr} />
    </div>
  );
}

export default App;
