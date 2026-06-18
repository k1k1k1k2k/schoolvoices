/* ============================================
   学长说 SchoolVoices — requests.js
   学校催更 / 评价补充请求管理
   ============================================ */

const STORAGE_KEY = 'sv_requests';

/** 读取所有请求 */
export function getRequests() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch { return []; }
}

/** 保存请求 */
function saveRequests(requests) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
}

/** 添加催更请求 */
export function addSchoolRequest(schoolName, dimension = null) {
  const requests = getRequests();
  const existing = requests.find(r => r.school === schoolName && r.dimension === dimension);
  if (existing) {
    existing.count = (existing.count || 1) + 1;
    existing.updated = new Date().toISOString();
  } else {
    requests.push({
      school: schoolName,
      dimension: dimension,
      count: 1,
      created: new Date().toISOString(),
      updated: new Date().toISOString(),
    });
  }
  saveRequests(requests);

  // 尝试发到 Formspree（如果配置了）
  trySendToFormspree(schoolName, dimension);

  return requests;
}

/** 发送到 Formspree */
function trySendToFormspree(schoolName, dimension) {
  const formId = '{{FORMSPREE_ID}}';
  if (formId.includes('{{')) return;

  fetch(`https://formspree.io/f/${formId}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      school: schoolName,
      dimension: dimension || '全部',
      timestamp: new Date().toISOString(),
    }),
  }).catch(() => {});
}

/** 获取按催更次数排序的学校列表 */
export function getTopRequests() {
  const requests = getRequests();
  const schoolMap = {};
  for (const r of requests) {
    if (!schoolMap[r.school]) schoolMap[r.school] = { count: 0, dimensions: [] };
    schoolMap[r.school].count += r.count;
    if (r.dimension) schoolMap[r.school].dimensions.push(r.dimension);
  }
  return Object.entries(schoolMap)
    .map(([school, data]) => ({ school, ...data }))
    .sort((a, b) => b.count - a.count);
}

/** 显示催更弹窗 */
export function showRequestModal(schoolName = '', dimension = '') {
  // 移除旧弹窗
  const old = document.querySelector('.request-overlay');
  if (old) old.remove();

  const overlay = document.createElement('div');
  overlay.className = 'request-overlay';
  overlay.innerHTML = `
    <div class="auth-modal" style="max-width:380px">
      <button class="close-btn" id="reqClose">✕</button>
      <h2>📢 催更学校</h2>
      <p style="font-size:14px;color:var(--color-text-secondary);margin-bottom:16px">
        告诉我们你想了解哪所学校，我们会优先抓取数据。
      </p>
      <div class="form-group">
        <label>学校名称</label>
        <input type="text" id="reqSchool" value="${schoolName}" placeholder="请输入学校全称">
      </div>
      <div class="form-group">
        <label>想了解什么？</label>
        <select id="reqDimension">
          <option value="" ${!dimension?'selected':''}>全部信息</option>
          <option value="canteen" ${dimension==='canteen'?'selected':''}>食堂</option>
          <option value="dorm" ${dimension==='dorm'?'selected':''}>宿舍</option>
          <option value="teaching" ${dimension==='teaching'?'selected':''}>教学</option>
          <option value="exam_system" ${dimension==='exam_system'?'selected':''}>考试制度</option>
          <option value="transportation" ${dimension==='transportation'?'selected':''}>交通出行</option>
          <option value="business_district" ${dimension==='business_district'?'selected':''}>周边商圈</option>
        </select>
      </div>
      <div class="success-msg" id="reqSuccess" style="display:none;color:var(--color-success);text-align:center;margin-bottom:8px">
        ✅ 催更成功！我们会尽快处理
      </div>
      <button class="btn btn-primary" id="reqSubmit" style="width:100%">提交催更</button>
    </div>
  `;
  document.body.appendChild(overlay);

  const close = () => overlay.remove();
  overlay.querySelector('#reqClose').onclick = close;
  overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });

  overlay.querySelector('#reqSubmit').onclick = () => {
    const name = overlay.querySelector('#reqSchool').value.trim();
    const dim = overlay.querySelector('#reqDimension').value;
    if (!name) { alert('请输入学校名称'); return; }
    addSchoolRequest(name, dim || null);
    overlay.querySelector('#reqSuccess').style.display = 'block';
    overlay.querySelector('#reqSubmit').textContent = '已提交 ✓';
    overlay.querySelector('#reqSubmit').disabled = true;
    setTimeout(close, 2000);
  };
}

// 全局
if (typeof window !== 'undefined') {
  window._sv_request_school = (name) => showRequestModal(name || '');
  window._sv_request_dim = (schoolId, tabName) => {
    const dimLabels = { canteen:'食堂', dorm:'宿舍', teaching:'教学', exam:'考试制度', transport:'商圈交通' };
    const dim = dimLabels[tabName] || tabName;
    // 从当前页面获取学校名
    const nameEl = document.getElementById('schoolName');
    const schoolName = nameEl ? nameEl.textContent : schoolId;
    showRequestModal(schoolName, dim);
  };
}
