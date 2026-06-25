/* 선생님 전용 좌상단 메뉴 — 모든 선생님 화면에 주입.
   햄버거 버튼 클릭 시 버튼에서 퍼져 나오는 세로 패널이 열리고,
   메인 화면 / 학생 / 신규 가입 탭으로 이동한다. */
(function () {
  const ICONS = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9.5 12 3l9 6.5"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg>',
    students: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    signup: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
    hamburger: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'
  };

  const TABS = [
    { href: 'teacher.html', label: '메인 화면', sub: '검사·출결 대시보드', icon: ICONS.home, match: ['teacher.html', ''] },
    { href: 'teacher-students.html', label: '학생', sub: '학생 검색·프로필 관리', icon: ICONS.students, match: ['teacher-students.html', 'teacher-profile.html'] },
    { href: 'teacher-signup.html', label: '신규 가입', sub: '새 학생 아이디 생성', icon: ICONS.signup, match: ['teacher-signup.html'] }
  ];

  const CSS = `
    .menu-fab {
      position: fixed; top: 12px; left: 16px; z-index: 60;
      width: 42px; height: 42px; border-radius: 50%;
      background: var(--surface); border: 1px solid var(--border);
      box-shadow: var(--shadow); cursor: pointer; color: var(--teacher);
      display: flex; align-items: center; justify-content: center;
      transition: transform .15s, box-shadow .15s; }
    .menu-fab svg { width: 20px; height: 20px; }
    .menu-fab:hover { transform: translateY(-1px); box-shadow: 0 8px 22px rgba(63,125,110,.22); }
    .menu-fab:active { transform: scale(.94); }
    .menu-overlay { position: fixed; inset: 0; z-index: 200; background: rgba(58,50,42,.32);
      opacity: 0; pointer-events: none; transition: opacity .28s ease; }
    .menu-overlay.show { opacity: 1; pointer-events: auto; }
    .menu-panel {
      position: fixed; top: 12px; left: 16px;
      width: 270px; max-width: calc(100vw - 32px); height: calc(100vh - 24px);
      background: var(--surface); border: 1px solid var(--border); border-radius: 22px;
      box-shadow: 0 30px 80px rgba(0,0,0,.28); padding: 16px 14px;
      display: flex; flex-direction: column; gap: 7px;
      transform-origin: top left; transform: scale(.16); opacity: 0;
      transition: transform .36s cubic-bezier(.16,1,.3,1), opacity .22s ease; }
    .menu-overlay.show .menu-panel { transform: scale(1); opacity: 1; }
    .menu-head { display: flex; align-items: center; justify-content: space-between;
      padding: 6px 6px 14px; margin-bottom: 4px; border-bottom: 1px solid var(--border); }
    .menu-logo { display: flex; align-items: center; gap: 9px; font-size: 17px; font-weight: 800; letter-spacing: -.4px; }
    .menu-logo .ic { width: 30px; height: 30px; border-radius: 9px;
      background: linear-gradient(135deg, var(--teacher), #5fa593); color: #fff;
      display: flex; align-items: center; justify-content: center; }
    .menu-logo .ic svg { width: 17px; height: 17px; }
    .menu-logo .in { color: var(--teacher); }
    .menu-close { background: var(--surface2); border: none; width: 30px; height: 30px; border-radius: 8px;
      cursor: pointer; color: var(--muted); display: flex; align-items: center; justify-content: center; }
    .menu-close svg { width: 15px; height: 15px; }
    .menu-close:hover { background: var(--border); color: var(--text); }
    .menu-tab { display: flex; align-items: center; gap: 12px; padding: 13px 13px; border-radius: 13px;
      border: 1px solid transparent; background: none; font-size: 15.5px; font-weight: 700; letter-spacing: -.3px;
      color: var(--text); cursor: pointer; text-align: left; transition: background .15s, border-color .15s, color .15s; }
    .menu-tab > svg { width: 19px; height: 19px; flex-shrink: 0; color: var(--muted); }
    .menu-tab:hover { background: var(--surface2); }
    .menu-tab.active { background: var(--teacher-soft); color: var(--teacher); }
    .menu-tab.active > svg { color: var(--teacher); }
    .menu-tab .mt-txt { display: flex; flex-direction: column; }
    .menu-tab .mt-sub { font-size: 11.5px; font-weight: 500; color: var(--muted); margin-top: 2px; }
  `;

  function build() {
    if (document.getElementById('menu-overlay')) return;
    const page = (location.pathname.split('/').pop() || 'teacher.html');

    const style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);

    const fab = document.createElement('button');
    fab.className = 'menu-fab';
    fab.setAttribute('aria-label', '메뉴');
    fab.innerHTML = ICONS.hamburger;
    fab.addEventListener('click', open);
    document.body.appendChild(fab);

    const overlay = document.createElement('div');
    overlay.className = 'menu-overlay';
    overlay.id = 'menu-overlay';
    const tabsHTML = TABS.map(t => {
      const active = t.match.indexOf(page) >= 0 ? ' active' : '';
      return `<button class="menu-tab${active}" onclick="location.href='${t.href}'">
        ${t.icon}
        <span class="mt-txt">${t.label}<span class="mt-sub">${t.sub}</span></span>
      </button>`;
    }).join('');
    overlay.innerHTML = `<nav class="menu-panel" id="menu-panel">
      <div class="menu-head">
        <div class="menu-logo"><span class="ic">${ICONS.book}</span> Read<span class="in"> In</span></div>
        <button class="menu-close" aria-label="닫기">${ICONS.close}</button>
      </div>
      ${tabsHTML}
    </nav>`;
    document.body.appendChild(overlay);

    overlay.addEventListener('click', e => { if (e.target.id === 'menu-overlay') close(); });
    overlay.querySelector('.menu-close').addEventListener('click', close);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  }

  function open() { const o = document.getElementById('menu-overlay'); if (o) o.classList.add('show'); }
  function close() { const o = document.getElementById('menu-overlay'); if (o) o.classList.remove('show'); }

  if (document.body) build();
  else document.addEventListener('DOMContentLoaded', build);

  window.TeacherMenu = { open, close };
})();
