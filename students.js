/* 공유 학생 레지스트리 — 모든 화면이 같은 학생 정보를 사용한다.
   선생님이 학생 정보를 수정하면 로그인/학생/학부모 화면 전부에 반영된다. */
(function () {
  const KEY = 'readin_students';

  function load() {
    let arr;
    try { arr = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { arr = null; }
    if (!Array.isArray(arr) || arr.length === 0) {
      arr = [{ id: '1', name: '홍길동', level: 1, age: null }];
      localStorage.setItem(KEY, JSON.stringify(arr));
    }
    return arr;
  }
  function save(arr) { localStorage.setItem(KEY, JSON.stringify(arr)); }

  function all() { return load(); }
  function byId(id) { return load().find(s => String(s.id) === String(id)) || null; }
  function exists(id) { return !!byId(id); }
  function searchByName(q) {
    const k = String(q || '').trim().toLowerCase();
    if (!k) return [];
    return load().filter(s => String(s.name || '').toLowerCase().includes(k));
  }
  function add(student) {
    const arr = load();
    arr.push(student);
    save(arr);
    return student;
  }
  function update(id, patch) {
    const arr = load();
    const i = arr.findIndex(s => String(s.id) === String(id));
    if (i < 0) return null;
    arr[i] = Object.assign({}, arr[i], patch);
    save(arr);
    return arr[i];
  }

  // 아이디 변경 — 관련된 모든 저장 데이터의 studentId/키도 함께 이전
  function changeId(oldId, newId) {
    oldId = String(oldId); newId = String(newId);
    if (oldId === newId) return true;
    if (exists(newId)) return false; // 중복 방지

    // 학생 레지스트리
    const arr = load();
    const i = arr.findIndex(s => String(s.id) === oldId);
    if (i < 0) return false;
    arr[i].id = newId;
    save(arr);

    // studentId 필드를 쓰는 배열들
    ['readin_attendance', 'readin_rotation', 'readin_books'].forEach(k => {
      let list;
      try { list = JSON.parse(localStorage.getItem(k) || '[]'); } catch (e) { list = []; }
      let changed = false;
      list.forEach(r => { if (String(r.studentId) === oldId) { r.studentId = newId; changed = true; } });
      if (changed) localStorage.setItem(k, JSON.stringify(list));
    });

    // 학생별 키 (라이브 독서 상태 / 검사)
    ['readin_reading_', 'readin_inspection_'].forEach(prefix => {
      const v = localStorage.getItem(prefix + oldId);
      if (v != null) {
        localStorage.setItem(prefix + newId, v);
        localStorage.removeItem(prefix + oldId);
      }
    });
    return true;
  }

  // 학생 계정 삭제 — 레지스트리 + 관련된 모든 저장 데이터 제거
  function remove(id) {
    id = String(id);
    const arr = load().filter(s => String(s.id) !== id);
    save(arr);
    ['readin_attendance', 'readin_rotation', 'readin_books'].forEach(k => {
      let list;
      try { list = JSON.parse(localStorage.getItem(k) || '[]'); } catch (e) { list = []; }
      const filtered = list.filter(r => String(r.studentId) !== id);
      if (filtered.length !== list.length) localStorage.setItem(k, JSON.stringify(filtered));
    });
    localStorage.removeItem('readin_reading_' + id);
    localStorage.removeItem('readin_inspection_' + id);
    return true;
  }

  // 레벨 표기: 0 또는 '기초' → 기초단계, 그 외 숫자 → 그대로
  function levelLabel(level) {
    if (level === 0 || level === '0' || level === '기초') return '기초';
    return String(level);
  }

  window.ReadinStudents = { all, byId, exists, searchByName, add, update, changeId, remove, levelLabel, KEY };

  load(); // 포함되는 즉시 기본 학생(홍길동) 시드 보장
})();
