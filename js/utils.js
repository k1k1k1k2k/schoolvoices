/* ============================================
   学长说 SchoolVoices — utils.js
   共享工具函数
   ============================================ */

/**
 * 从 URL 查询字符串中获取参数值
 * @param {string} name - 参数名
 * @returns {string|null}
 */
export function getParam(name) {
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
}

/**
 * 判断值是否为空（null / undefined / 空字符串）
 * @param {*} val
 * @returns {boolean}
 */
export function isEmpty(val) {
  return val === null || val === undefined || val === '' || val == null;
}

/**
 * 判断数组是否为空或不存在
 * @param {*[]|null|undefined} arr
 * @returns {boolean}
 */
export function isArrayEmpty(arr) {
  return !arr || arr.length === 0;
}

/**
 * 格式化评分显示：数字 + 星级
 * @param {number|null|undefined} score
 * @returns {string} HTML 字符串
 */
export function formatScore(score) {
  if (isEmpty(score)) {
    return '<span class="score-placeholder">暂无评分</span>';
  }
  const num = Number(score);
  const stars = renderStars(num);
  return `<span class="score-value">${num.toFixed(1)}</span>
          <span class="score-stars" title="${num} 分">${stars}</span>
          <span class="score-total">/ 5</span>`;
}

/**
 * 渲染星级（带半星支持）
 * @param {number} rating - 0-5 的评分
 * @returns {string}
 */
function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.25 && rating - full < 0.75;
  const ceil = Math.ceil(rating);
  const empty = 5 - (half ? full + 1 : ceil);

  let stars = '';
  for (let i = 0; i < full; i++) stars += '★';
  if (half) stars += '☆';
  for (let i = 0; i < empty; i++) stars += '☆';

  return stars;
}

/**
 * 创建 DOM 元素的简便方法
 * @param {string} tag
 * @param {object} attrs
 * @param {(string|HTMLElement|HTMLElement[]|null)} children
 * @returns {HTMLElement}
 */
export function createEl(tag, attrs = {}, children = null) {
  const el = document.createElement(tag);

  for (const [key, val] of Object.entries(attrs)) {
    if (key === 'className') {
      el.className = val;
    } else if (key.startsWith('data-')) {
      el.setAttribute(key, val);
    } else if (key === 'html') {
      el.innerHTML = val;
    } else if (key === 'style' && typeof val === 'object') {
      Object.assign(el.style, val);
    } else {
      el.setAttribute(key, val);
    }
  }

  if (children) {
    if (Array.isArray(children)) {
      children.forEach(child => {
        if (child instanceof HTMLElement) el.appendChild(child);
        else if (typeof child === 'string') el.appendChild(document.createTextNode(child));
      });
    } else if (children instanceof HTMLElement) {
      el.appendChild(children);
    } else if (typeof children === 'string') {
      el.textContent = children;
    }
  }

  return el;
}

/**
 * 渲染"暂无评价"占位区域
 * @param {string} label - 表单标签名（如"食堂评价"）
 * @returns {string} HTML 字符串
 */
export function renderPlaceholder(label = '') {
  return `
    <div class="placeholder-block">
      <div class="placeholder-icon">📝</div>
      <p class="placeholder-text">暂无${label}评价，欢迎补充</p>
      <button class="btn btn-outline btn-sm" disabled>
        <span>我来写</span>
      </button>
    </div>
  `;
}

/**
 * 渲染布尔字段指示器
 * @param {boolean|null|undefined} val
 * @param {string} trueLabel - true 时的标签
 * @param {string} falseLabel - false 时的标签
 * @returns {string} HTML
 */
export function renderBoolean(val, trueLabel = '有', falseLabel = '无') {
  if (isEmpty(val)) {
    return '<span class="bool-unknown">暂无数据</span>';
  }
  if (val === true) {
    return `<span class="bool-true">✓ ${trueLabel}</span>`;
  }
  return `<span class="bool-false">✗ ${falseLabel}</span>`;
}

/**
 * 渲染来源链接列表
 * @param {Array<{platform:string, title:string, url:string, date:string}>} sources
 * @returns {string} HTML
 */
export function renderSources(sources) {
  if (isArrayEmpty(sources)) return '';
  const items = sources.map(s =>
    `<a href="${s.url}" class="source-link" target="_blank" rel="noopener">
      <span class="source-platform">${s.platform}</span>
      <span class="source-title">${s.title}</span>
      <span class="source-date">${s.date || ''}</span>
    </a>`
  ).join('');
  return `<div class="source-list">
    <h4 class="source-list-title">参考来源</h4>
    ${items}
  </div>`;
}

/**
 * 防抖函数
 * @param {Function} fn
 * @param {number} delay - 毫秒
 * @returns {Function}
 */
export function debounce(fn, delay = 300) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

/**
 * 高亮搜索关键词
 * @param {string} text
 * @param {string} query
 * @returns {string} HTML
 */
export function highlightText(text, query) {
  if (isEmpty(query) || isEmpty(text)) return text;
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escaped})`, 'gi');
  return text.replace(regex, '<mark class="highlight">$1</mark>');
}
