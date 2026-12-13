'use strict';

const endpoint = 'https://script.google.com/macros/s/AKfycbyN5Gzjrzvf_hnewWGnFdeQpl0YpSbcR8aRsW8BGQbOsd2_ajsuAkwD228JwyccQj1h/exec';
const byId = id => document.getElementById(id);
const fields = ['alias', 'date', 'quote', 'mind', 'page'];
const book = {title: '행동으로 사랑하라', author: '러스 해리스', color: '#91332f'};
const participants = [
  '농담', '농부', '레고랜드', '만만', '목마가렛', '밝은열정', '보나',
  '연경', '예뻐라', '옥돌', '온봄', '자연', '젬마', '지평'
];
const aliasSelect = byId('alias');
const customAlias = byId('custom-alias');
// Saved aliases are trimmed, so a single space cannot clash with a real name.
const customOption = new Option('직접 입력', ' ');
const initialFilter = new URLSearchParams(location.search).get('alias') || '';
let filter = initialFilter;
let entries = [];
let loaded = false;
let editing = null;
let pendingId = null;
let saving = false;
let loadVersion = 0;
let imageLibrary;
const busyEntries = new Set();

function seoulToday() {
  return new Intl.DateTimeFormat('sv-SE', {timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit'}).format(new Date());
}

function writerToken(required) {
  try {
    let token = localStorage.getItem('journal19-writer');
    if (!token && required) {
      token = crypto.randomUUID() + crypto.randomUUID();
      localStorage.setItem('journal19-writer', token);
    }
    return token || '';
  } catch {
    if (required) throw Error('글을 쓰려면 이 브라우저에서 저장 공간을 허용해 줘.');
    return '';
  }
}

async function api(path = 'records', method = 'GET', data) {
  const body = {season: 19, path, method, data, writerToken: writerToken(method !== 'GET')};
  let value;
  try {
    const response = await fetch(endpoint, {
      method: 'POST', headers: {'Content-Type': 'text/plain;charset=utf-8'},
      body: JSON.stringify(body), signal: AbortSignal.timeout(35000)
    });
    if (!response.ok) throw Error();
    value = await response.json();
  } catch {
    throw Error('기록장 연결을 확인해 줘. 잠시 뒤 다시 시도할 수 있어.');
  }
  if (value?.season !== 19) throw Error('시즌 19 저장소 연결을 확인하고 있어. 잠시 뒤 다시 시도해 줘.');
  if (!value.ok) {
    const error = Error(value.error || '요청을 마치지 못했어.');
    error.status = value.status;
    throw error;
  }
  return value;
}

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function button(text, action) {
  const node = element('button', text);
  node.type = 'button';
  node.onclick = action;
  return node;
}

function likeStatus() { return byId('list-status'); }

function updateAliases(selected = aliasSelect.value) {
  const aliases = new Set(participants);
  const recorded = new Set(entries.map(entry => entry.alias));
  for (const alias of [...recorded].sort((a, b) => a.localeCompare(b, 'ko'))) aliases.add(alias);

  const choices = [...aliases].map(alias => new Option(alias, alias));
  if (selected && selected !== customOption.value && !aliases.has(selected)) choices.push(new Option(selected, selected));
  aliasSelect.replaceChildren(new Option('별칭 선택', ''), ...choices, customOption);
  aliasSelect.value = selected;

  if (filter) aliases.add(filter);
  byId('filter').replaceChildren(new Option('모두', ''), ...[...aliases].map(alias => new Option(alias, alias)));
  byId('filter').value = filter;
}

aliasSelect.onchange = () => {
  customAlias.hidden = !customOption.selected;
  customAlias.required = customOption.selected;
  if (customOption.selected) customAlias.focus();
};

function setFilter(value) {
  filter = value;
  byId('filter').value = filter;
  const url = new URL(location.href);
  if (value) url.searchParams.set('alias', value);
  else url.searchParams.delete('alias');
  history.replaceState(null, '', url);
  render();
}

function resetForm() {
  editing = null;
  pendingId = null;
  for (const name of ['quote','mind','page']) byId(name).value = '';
  byId('date').value = byId('date').max = seoulToday();
  byId('save').textContent = '기록 남기기 ↗';
  byId('cancel').hidden = true;
}

function edit(entry) {
  if (saving) return;
  editing = entry;
  for (const name of fields) byId(name).value = entry[name];
  customAlias.hidden = true;
  customAlias.required = false;
  byId('save').textContent = '수정 저장';
  byId('cancel').hidden = false;
  byId('form-status').textContent = '이 글을 수정하고 있어.';
  byId('write').scrollIntoView();
  byId('quote').focus({preventScroll: true});
}

async function changeEntry(entry, fn) {
  if (busyEntries.has(entry.id) || saving) return;
  busyEntries.add(entry.id);
  render();
  try {
    await fn();
  } catch (error) {
    likeStatus().textContent = error.message;
  } finally {
    busyEntries.delete(entry.id);
    render();
  }
}

async function removeEntry(entry) {
  if (!confirm('이 글을 모두의 기록장에서 삭제할까?')) return;
  await changeEntry(entry, async () => {
    await api('records', 'DELETE', {id: entry.id, revision: entry.revision});
    ++loadVersion;
    entries = entries.filter(item => item.id !== entry.id);
    updateAliases();
    if (editing?.id === entry.id) resetForm();
    likeStatus().textContent = '기록을 삭제했어.';
  });
}

function heart(entry) {
  const node = button((entry.liked ? '♥' : '♡') + ' 좋아요 ' + entry.likeCount, async () => {
    await changeEntry(entry, async () => {
      const result = await api('likes', 'PUT', {id: entry.id, liked: !entry.liked});
      ++loadVersion;
      const current = entries.find(item => item.id === entry.id);
      if (current) Object.assign(current, {liked: result.liked, likeCount: result.likeCount});
      likeStatus().textContent = result.liked ? '좋아요를 남겼어.' : '좋아요를 취소했어.';
    });
  });
  node.setAttribute('aria-pressed', String(entry.liked));
  return node;
}

async function saveImage(entry, node) {
  if (!imageLibrary) {
    imageLibrary = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
      script.onload = resolve;
      script.onerror = () => { script.remove(); reject(Error('이미지 도구를 불러오지 못했어. 다시 시도해 줘.')); };
      document.head.append(script);
    });
  }
  try {
    await imageLibrary;
    await downloadEntryImage(entry, node, book);
  } catch (error) {
    imageLibrary = null;
    likeStatus().textContent = error.message;
  }
}

function card(entry) {
  const article = element('article', '', 'entry');
  const meta = element('div', '', 'entry-meta');
  const time = element('time', entry.date.replaceAll('-', '. '));
  time.dateTime = entry.date;
  meta.append(button(entry.alias, () => setFilter(entry.alias)), time);
  article.append(meta);
  if (entry.quote) article.append(element('blockquote', entry.quote));
  if (entry.quote || entry.page) article.append(element('cite', '러스 해리스 · 『행동으로 사랑하라』' + (entry.page ? ' · ' + entry.page + '쪽' : '')));
  if (entry.mind) article.append(element('p', entry.mind));
  const actions = element('div', '', 'entry-actions');
  const imageButton = button('이미지 저장 ↓', () => saveImage(entry, imageButton));
  actions.append(heart(entry), imageButton);
  if (entry.canEdit) actions.append(button('수정', () => edit(entry)), button('삭제', () => removeEntry(entry)));
  if (busyEntries.has(entry.id)) for (const control of actions.children) control.disabled = true;
  article.append(actions);
  return article;
}

function selectedEntries() {
  const direction = byId('sort').value === 'asc' ? 1 : -1;
  return entries.filter(e => !filter || e.alias === filter)
    .sort((a,b) => direction * (a.date.localeCompare(b.date) || a.created.localeCompare(b.created)));
}

function render() {
  if (!loaded) return;
  const list = selectedEntries();
  byId('count').textContent = (filter ? filter + '의 기록 ' : '전체 기록 ') + list.length + '개';
  byId('export').disabled = !list.length;
  if (list.length) {
    byId('entries').replaceChildren(...list.map(card));
  } else {
    const empty = element('div', '', 'empty');
    const link = element('a', '첫 기록 남기기 ↗', 'text-link');
    link.href = '#write';
    empty.append(element('h3', filter ? filter + '의 첫 기록을 기다리고 있어.' : '아직 첫 기록을 기다리고 있어.'),
      element('p', '오늘 마음에 남은 한 줄부터 적어 봐.'), link);
    byId('entries').replaceChildren(empty);
  }
}

async function load() {
  const version = ++loadVersion;
  try {
    const result = await api();
    if (version !== loadVersion) return false;
    entries = result.entries;
    updateAliases();
    loaded = true;
    render();
    return true;
  } catch (error) {
    if (version === loadVersion) {
      if (!loaded) byId('count').textContent = '기록을 불러오지 못했어.';
      likeStatus().textContent = error.message;
    }
    return false;
  }
}

byId('form').onsubmit = async event => {
  event.preventDefault();
  if (saving) return;
  const item = Object.fromEntries(fields.map(name => [name, byId(name).value.trim()]));
  if (customOption.selected) item.alias = customAlias.value.trim();
  if (!item.alias || (!item.quote && !item.mind)) {
    byId('form-status').textContent = '별칭과 문장 또는 마음 한 줄을 남겨 줘.';
    if (!item.alias) (customOption.selected ? customAlias : aliasSelect).focus();
    else byId('mind').focus();
    return;
  }
  pendingId ||= crypto.randomUUID();
  item.id = editing?.id || pendingId;
  item.revision = editing?.revision;
  saving = true;
  const controls = [...byId('form').elements];
  controls.forEach(control => control.disabled = true);
  byId('form-status').textContent = '공동 기록장에 저장하는 중…';
  try {
    await api('records', editing ? 'PUT' : 'POST', item);
    resetForm();
    try { localStorage.setItem('journal19-alias', item.alias); } catch {}
    if (filter && filter !== item.alias) setFilter(item.alias);
    const refreshed = await load();
    byId('form-status').textContent = refreshed ? '모두의 기록장에 남겼어.' : '저장했어. 아래에서 새로 불러오기를 눌러 확인해 줘.';
  } catch (error) {
    byId('form-status').textContent = error.message;
    if (error.status === 409 && await load()) {
      const saved = entries.find(entry => entry.id === item.id && entry.canEdit);
      if (saved) {
        editing = saved;
        byId('cancel').hidden = false;
        byId('save').textContent = '수정 저장';
        byId('form-status').textContent = '목록에서 최신 글을 확인해 줘. 작성 중인 내용으로 바꾸려면 수정 저장을 눌러 줘.';
      } else if (!entries.some(entry => entry.id === item.id)) {
        editing = null;
        pendingId = null;
        byId('cancel').hidden = true;
        byId('save').textContent = '새 기록으로 남기기';
        byId('form-status').textContent = '기존 글이 삭제됐어. 작성 중인 내용은 새 기록으로 남길 수 있어.';
      }
    }
  } finally {
    saving = false;
    controls.forEach(control => control.disabled = false);
  }
};

byId('cancel').onclick = () => { resetForm(); byId('form-status').textContent = '수정을 취소했어.'; };
byId('filter').onchange = event => setFilter(event.target.value);
byId('sort').onchange = render;
byId('reload').onclick = async () => {
  const control = byId('reload');
  control.disabled = true;
  if (await load()) likeStatus().textContent = '최근 기록을 불러왔어.';
  control.disabled = false;
};
byId('export').onclick = () => {
  const list = selectedEntries();
  if (!list.length) return;
  const lines = list.map(e => [e.date + ' · ' + e.alias, e.quote, e.page && e.page + '쪽', e.mind].filter(Boolean).join('\n\n'));
  const file = new Blob(['『행동으로 사랑하라』 · ' + (filter || '모두') + '의 기록\n\n' + lines.join('\n\n──────────\n\n')], {type:'text/plain;charset=utf-8'});
  const link = element('a');
  link.href = URL.createObjectURL(file);
  link.download = '행동으로 사랑하라_' + (filter || '모두') + '의 기록.txt';
  document.body.append(link); link.click(); link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 10000);
};
byId('export').disabled = true;
resetForm();
let savedAlias = '';
try { savedAlias = localStorage.getItem('journal19-alias') || ''; } catch {}
updateAliases(savedAlias);
load();
window.addEventListener('pageshow', event => { if (event.persisted) load(); });
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && !saving && !busyEntries.size) {
    byId('date').max = seoulToday();
    load();
  }
});
