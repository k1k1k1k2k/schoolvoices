/* ============================================
   学长说 SchoolVoices — school-card.js
   院校卡片渲染
   ============================================ */

import { isEmpty, formatScore } from './utils.js';

/** 维度图标映射 */
const DIM_ICONS = {
  canteen: '🍽️',
  dorm: '🏠',
  teaching: '📚',
  exam_system: '📝',
  transportation: '🚇',
  business_district: '🏬'
};

/** 维度中文名 */
const DIM_NAMES = {
  canteen: '食堂',
  dorm: '宿舍',
  teaching: '教学',
  exam_system: '考试',
  transportation: '交通',
  business_district: '商圈'
};

/**
 * 计算学校综合评分（所有有评分的维度的均值）
 * @param {object} ratings
 * @returns {number|null}
 */
export function calcOverallScore(ratings) {
  if (!ratings) return null;
  let sum = 0;
  let count = 0;
  for (const key of Object.keys(ratings)) {
    const r = ratings[key];
    if (r && !isEmpty(r.score)) {
      sum += Number(r.score);
      count++;
    }
  }
  return count > 0 ? sum / count : null;
}

/**
 * 获取标签 CSS class
 * @param {string} tag
 * @returns {string}
 */
function getTagClass(tag) {
  if (tag === '985') return 'tag-985';
  if (tag === '211') return 'tag-211';
  if (tag === '双一流') return 'tag-double-first';
  // 省份或城市名
  const provinces = ['北京','上海','天津','重庆','浙江','江苏','广东','湖北','四川','黑龙江','新疆','河南','安徽','湖南','山东','陕西','福建','辽宁','吉林','江西','河北','山西','内蒙古','甘肃','宁夏','青海','西藏','广西','云南','贵州','海南'];
  if (provinces.includes(tag)) return 'tag-province';
  return 'tag-default';
}

/**
 * 获取前3个评分最高的维度标签
 * @param {object} ratings
 * @returns {Array<{key:string, score:number}>}
 */
function getTopDimensions(ratings) {
  if (!ratings) return [];
  const dims = [];
  for (const [key, val] of Object.entries(ratings)) {
    if (val && !isEmpty(val.score)) {
      dims.push({ key, score: Number(val.score) });
    }
  }
  dims.sort((a, b) => b.score - a.score);
  return dims.slice(0, 3);
}

/**
 * 渲染单个院校卡片
 * @param {object} school
 * @returns {HTMLElement}
 */
export function renderCard(school) {
  const overall = calcOverallScore(school.ratings);

  // 构建 HTML
  const card = document.createElement('a');
  card.className = 'school-card';
  card.href = `school.html?id=${school.id}`;

  // 分数 HTML
  const scoreHTML = overall !== null
    ? `<span class="score-value">${overall.toFixed(1)}</span>
       <span class="score-stars">${'★'.repeat(Math.round(overall))}${'☆'.repeat(5 - Math.round(overall))}</span>`
    : '<span class="card-score-no-data">暂无评分</span>';

  // 标签 HTML
  const tagsHTML = school.tags.map(t =>
    `<span class="tag ${getTagClass(t)}">${t}</span>`
  ).join('');

  // 维度标签 HTML
  const topDims = getTopDimensions(school.ratings);
  const dimsHTML = topDims.length > 0
    ? topDims.map(d =>
        `<span class="dim-tag">
          <span class="dim-icon">${DIM_ICONS[d.key] || '📌'}</span>
          ${DIM_NAMES[d.key] || d.key} ${d.score.toFixed(1)}
        </span>`
      ).join('')
    : '<span class="dim-tag" style="color:var(--color-text-muted)">暂无维度评价</span>';

  card.innerHTML = `
    <div class="card-header">
      <h2 class="card-name">${school.name}</h2>
      <div class="card-score">${scoreHTML}</div>
    </div>
    <div class="card-tags">${tagsHTML}</div>
    <div class="card-dimensions">${dimsHTML}</div>
  `;

  return card;
}

/**
 * 渲染院校卡片网格
 * @param {Array} schools - 院校数组
 * @param {HTMLElement} container - 网格容器
 * @param {string} query - 搜索关键词（用于高亮）
 */
export function renderCardGrid(schools, container, query = '') {
  container.innerHTML = '';

  if (schools.length === 0) {
    const searchTerm = query || '';
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">🔍</div>
        <p class="empty-state-title">未找到"${searchTerm}"</p>
        <p class="empty-state-hint">该学校暂未收录</p>
        <button class="btn btn-primary" style="margin-top:12px" onclick="window._sv_request_school('${searchTerm}')">
          📢 点击催更
        </button>
      </div>
    `;
    return;
  }

  schools.forEach(school => {
    container.appendChild(renderCard(school));
  });
}
