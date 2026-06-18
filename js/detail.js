/* ============================================
   学长说 SchoolVoices — detail.js
   详情页编排入口
   ============================================ */

import { SCHOOLS } from './data.js';
import { getParam, isEmpty, isArrayEmpty, formatScore, renderPlaceholder, renderBoolean, renderSources } from './utils.js';
import { TabController } from './tabs.js';
import { initMap } from './map.js';
import { showRequestModal } from './requests.js';

/** Tab 到 panel ID 和 rating key 的映射 */
const TAB_MAP = {
  canteen:     { icon: '🍽️', name: '食堂', keys: ['canteen'] },
  dorm:        { icon: '🏠', name: '宿舍', keys: ['dorm'] },
  teaching:    { icon: '📚', name: '教学', keys: ['teaching'] },
  exam:        { icon: '📝', name: '考试制度', keys: ['exam_system'] },
  transport:   { icon: '🚇', name: '商圈交通', keys: ['transportation', 'business_district'] }
};

function init() {
  const schoolId = getParam('id');

  // 未找到学校
  if (!schoolId) {
    showError('未指定学校', '请从首页选择一个学校查看详情。');
    return;
  }

  const school = SCHOOLS.find(s => s.id === schoolId);
  if (!school) {
    showError('学校未找到', `未找到 ID 为 "${schoolId}" 的学校。`);
    return;
  }

  // 设置页面标题
  document.title = `${school.name} — 学长说 SchoolVoices`;

  // 渲染各部分
  renderHeader(school);
  renderInfoTab(school);
  renderRatingTabs(school);
  initTabs();
  initMapForSchool(school);
}

/* ===== 学校头部 ===== */
function renderHeader(school) {
  // 校名
  const nameEl = document.getElementById('schoolName');
  if (nameEl) nameEl.textContent = school.name;

  // 标签
  const tagsEl = document.getElementById('schoolTags');
  if (tagsEl) {
    tagsEl.innerHTML = school.tags.map(t => {
      let cls = 'tag-default';
      if (t === '985') cls = 'tag-985';
      else if (t === '211') cls = 'tag-211';
      else if (t === '双一流') cls = 'tag-double-first';
      else {
        const provinces = ['北京','上海','天津','重庆','浙江','江苏','广东','湖北','四川','黑龙江','新疆','河南','安徽','湖南','山东','陕西','福建','辽宁','吉林','江西','河北','山西','内蒙古','甘肃','宁夏','青海','西藏','广西','云南','贵州','海南'];
        if (provinces.includes(t)) cls = 'tag-province';
      }
      return `<span class="tag ${cls}">${t}</span>`;
    }).join('');
  }

  // 综合评分
  const scoreEl = document.getElementById('schoolOverallScore');
  if (scoreEl) {
    const overall = calcOverallFromRatings(school.ratings);
    if (overall !== null) {
      scoreEl.innerHTML = formatScore(overall);
    } else {
      scoreEl.innerHTML = '<span class="score-placeholder">暂无评分</span>';
    }
  }
}

/* ===== Tab 1: 基本信息 ===== */
function renderInfoTab(school) {
  const info = school.info || {};

  // 信息卡片
  const infoCard = document.getElementById('infoCard');
  if (infoCard) {
    const rows = [];
    if (info.address) rows.push(['地址', info.address]);
    if (info.phone) rows.push(['电话', `<a href="tel:${info.phone}">${info.phone}</a>`]);
    if (info.website) rows.push(['官网', `<a href="${info.website}" target="_blank" rel="noopener">${info.website}</a>`]);

    if (rows.length > 0) {
      infoCard.innerHTML = `
        <table class="info-table">
          ${rows.map(([label, value]) => `
            <tr>
              <td class="info-label">${label}</td>
              <td class="info-value">${value}</td>
            </tr>
          `).join('')}
        </table>
      `;
    } else {
      infoCard.innerHTML = renderPlaceholder('基本信息');
    }
  }
}

/* ===== Tab 2-6: 各维度评价 ===== */
function renderRatingTabs(school) {
  for (const [tabName, meta] of Object.entries(TAB_MAP)) {
    const panel = document.getElementById(`panel-${tabName}`);
    if (!panel) continue;

    const ratingKeys = meta.keys;
    const ratings = ratingKeys.map(k => ({ key: k, data: school.ratings?.[k] })).filter(r => r.data);

    if (ratings.length === 0) {
      panel.innerHTML = renderPlaceholder(meta.name) + `
        <div style="text-align:center;margin-top:8px">
          <button class="btn btn-outline btn-sm" onclick="window._sv_request_dim('${school.id}','${tabName}')">
            ✏️ 我来补充
          </button>
        </div>`;
      continue;
    }

    let html = '';

    ratings.forEach(({ key, data: rating }) => {
      const hasScore = !isEmpty(rating.score);
      const hasTags = !isArrayEmpty(rating.tags);
      const hasSummary = !isEmpty(rating.summary);
      const hasSources = !isArrayEmpty(rating.sources);

      if (ratingKeys.length > 1) {
        const subName = key === 'transportation' ? '🚇 交通出行' : '🏬 周边商圈';
        html += `<h3 class="info-card-title">${subName}</h3>`;
      }

      if (hasScore || hasTags) {
        html += '<div class="rating-header">';
        html += `<div class="score-display">${formatScore(rating.score)}</div>`;
        if (hasTags) {
          html += '<div class="rating-tags">';
          html += rating.tags.map(t => `<span class="tag tag-default">${t}</span>`).join('');
          html += '</div>';
        }
        html += '</div>';
      }

      if (key === 'dorm') {
        html += '<div class="boolean-row">';
        html += `<div class="boolean-item"><span class="label">空调：</span>${renderBoolean(rating.has_AC, '有空调', '无空调')}</div>`;
        html += `<div class="boolean-item"><span class="label">独立卫浴：</span>${renderBoolean(rating.independent_bathroom, '有独卫', '无独卫')}</div>`;
        html += '</div>';
      }

      if (key === 'exam_system') {
        html += '<div class="boolean-row">';
        html += `<div class="boolean-item"><span class="label">补考：</span>${renderBoolean(rating.has_make_up, '有', '无')}</div>`;
        html += `<div class="boolean-item"><span class="label">重修：</span>${renderBoolean(rating.has_retake, '有', '无')}</div>`;
        html += `<div class="boolean-item"><span class="label">双及格：</span>${renderBoolean(rating.has_double_pass, '有', '无')}</div>`;
        html += '</div>';
      }

      if (key === 'transportation') {
        if (!isArrayEmpty(rating.subway) || !isArrayEmpty(rating.bus)) {
          html += '<div class="boolean-row">';
          if (!isArrayEmpty(rating.subway)) {
            html += `<div class="boolean-item"><span class="label">🚇 地铁：</span>${rating.subway.join('、')}</div>`;
          }
          if (!isArrayEmpty(rating.bus)) {
            html += `<div class="boolean-item"><span class="label">🚌 公交：</span>${rating.bus.join('、')}</div>`;
          }
          html += '</div>';
        }
      }

      if (key === 'business_district') {
        if (!isArrayEmpty(rating.nearby)) {
          html += '<div class="boolean-row">';
          html += `<div class="boolean-item"><span class="label">🏬 附近商圈：</span>${rating.nearby.join('、')}</div>`;
          html += '</div>';
        }
      }

      if (hasSummary) {
        html += `<div class="rating-summary">${rating.summary}</div>`;
      }

      if (hasSources) {
        html += renderSources(rating.sources);
      }
    });

    panel.innerHTML = html || renderPlaceholder(meta.name);
  }
}

/* ===== Tab 控制器初始化 ===== */
function initTabs() {
  const tabsContainer = document.getElementById('tabsContainer');
  if (tabsContainer) {
    new TabController(tabsContainer);
  }
}

/* ===== 地图初始化 ===== */
function initMapForSchool(school) {
  const loc = school.info?.location;
  if (loc && loc.lng && loc.lat) {
    initMap('mapContainer', loc.lng, loc.lat, school.name);
  } else {
    const container = document.getElementById('mapContainer');
    if (container) {
      container.innerHTML = '<div class="map-placeholder">📍 暂无位置信息</div>';
    }
  }
}

/* ===== 综合评分计算 ===== */
function calcOverallFromRatings(ratings) {
  if (!ratings) return null;
  let sum = 0, count = 0;
  for (const key of Object.keys(ratings)) {
    const r = ratings[key];
    if (r && !isEmpty(r.score)) {
      sum += Number(r.score);
      count++;
    }
  }
  return count > 0 ? sum / count : null;
}

/* ===== 错误状态 ===== */
function showError(title, desc) {
  const root = document.getElementById('detailRoot');
  if (!root) return;
  root.innerHTML = `
    <div class="error-state">
      <div class="error-icon">😕</div>
      <h2 class="error-title">${title}</h2>
      <p class="error-desc">${desc}</p>
      <a href="index.html" class="btn btn-primary">← 返回首页</a>
    </div>
  `;
}

// 启动
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
