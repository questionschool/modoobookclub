// Installed next to the shared sheet/validation helpers in the bound journal project.
function j19Table(name, headers, create) {
  var book = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = book.getSheetByName(name);
  if (!sheet && !create) return {rows: []};
  if (!sheet) sheet = book.insertSheet(name);
  if (!sheet.getLastRow()) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  }
  return j18Rows(name);
}

function j19Date(value) {
  var date = new Date(value + 'T00:00:00Z');
  if (isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value ||
      value > Utilities.formatDate(new Date(), 'Asia/Seoul', 'yyyy-MM-dd')) {
    j18Fail('기록 날짜는 오늘까지의 날짜로 입력해 줘.');
  }
  return value;
}

function j19Handle(request) {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(15000)) {
    return jsonResponse({season: 19, ok: false, error: '기록장이 바빠. 잠시 뒤 다시 시도해 줘.'});
  }
  try {
    var result = j19Dispatch(request);
    return jsonResponse(Object.assign({season: 19, ok: true}, result));
  } catch (err) {
    return jsonResponse({season: 19, ok: false, status: err.status || 500,
      error: err.status ? err.message : '기록장에 연결하지 못했어. 잠시 뒤 다시 시도해 줘.'});
  } finally {
    lock.releaseLock();
  }
}

function j19Dispatch(request) {
  var method = request.method || 'GET';
  var path = request.path || 'records';
  var data = request.data || {};
  var owner = /^[\w-]{30,100}$/.test(request.writerToken || '') ? j18Hash(request.writerToken) : '';
  var headers = ['id','date','alias','quote','mind','page','created','owner_hash','revision','deleted'];
  var likeHeaders = ['record_id','visitor_hash','active','updated'];
  var journal = j19Table('Journal_19', headers, false);
  if (path === 'records' && method === 'GET') {
    var likes = j19Table('Likes_19', likeHeaders, false).rows;
    var summaries = new Map();
    likes.forEach(function(row) {
      if (row.active !== '1') return;
      var summary = summaries.get(row.record_id) || {likeCount: 0, liked: false};
      summary.likeCount++;
      if (owner && row.visitor_hash === owner) summary.liked = true;
      summaries.set(row.record_id, summary);
    });
    return {entries: journal.rows.filter(function(row) { return row.deleted !== '1'; }).map(function(row) {
      return Object.assign({id: row.id, alias: row.alias, date: row.date, quote: row.quote, page: row.page,
        mind: row.mind, created: row.created, revision: Number(row.revision),
        canEdit: !!owner && owner === row.owner_hash}, summaries.get(row.id) || {likeCount: 0, liked: false});
    })};
  }
  if (!owner) j18Fail('이 브라우저에서 저장 공간을 허용해 줘.', 403);
  var id = String(data.id || '');
  if (!/^[\w-]{20,80}$/.test(id)) j18Fail('기록 번호를 확인해 줘.');
  var old = journal.rows.find(function(row) { return row.id === id; });
  var now = new Date().toISOString();
  if (path === 'likes' && method === 'PUT') {
    if (!old || old.deleted === '1') j18Fail('해당 기록을 찾을 수 없어.', 404);
    if (typeof data.liked !== 'boolean') j18Fail('좋아요 상태를 확인해 줘.');
    var likesTable = j19Table('Likes_19', likeHeaders, true);
    var previous = likesTable.rows.find(function(row) { return row.record_id === id && row.visitor_hash === owner; });
    if (previous || data.liked) {
      var like = {record_id: id, visitor_hash: owner, active: data.liked ? '1' : '0', updated: now};
      j18Write(likesTable, like, previous && previous._row);
      if (previous) Object.assign(previous, like);
      else likesTable.rows.push(like);
    }
    return j18LikeSummary(likesTable.rows, id, owner);
  }
  if (path !== 'records' || ['POST','PUT','DELETE'].indexOf(method) < 0) j18Fail('지원하지 않는 요청이야.', 405);
  if (old && old.owner_hash !== owner) j18Fail('글을 쓴 브라우저에서 수정할 수 있어.', 403);
  if (!old && method !== 'POST') j18Fail('해당 기록을 찾을 수 없어.', 404);
  if (old && (old.deleted === '1' || (method !== 'POST' && old.revision !== String(data.revision)))) {
    j18Fail('기록이 바뀌었어. 새로 불러온 뒤 다시 확인해 줘.', 409);
  }
  if (method === 'DELETE') {
    old.deleted = '1';
    old.revision = Number(old.revision) + 1;
    j18Write(journal, old, old._row);
    return {id: id};
  }
  var item = {id: id, alias: j18Text(data.alias, 30), date: j19Date(String(data.date || '')),
    quote: j18Text(data.quote, 5000), mind: j18Text(data.mind, 10000), page: j18Text(data.page, 30),
    owner_hash: owner, created: old ? old.created : now, revision: old ? Number(old.revision) + 1 : 1, deleted: '0'};
  if (!item.alias || (!item.quote && !item.mind)) j18Fail('별칭과 문장 또는 마음 한 줄을 남겨 줘.');
  if (old && method === 'POST') {
    if (['alias','date','quote','mind','page'].some(function(k) { return item[k] !== old[k]; })) {
      j18Fail('앞서 보낸 글이 이미 저장됐어. 목록을 새로 불러와 확인해 줘.', 409);
    }
    return {id: id};
  }
  if (!journal.sheet) journal = j19Table('Journal_19', headers, true);
  j18Write(journal, item, old && old._row);
  return {id: id};
}
