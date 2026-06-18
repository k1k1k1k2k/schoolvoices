/* ============================================
   学长说 SchoolVoices — homepage.js
   首页编排入口
   ============================================ */

import { SCHOOLS } from './data.js';
import { renderCardGrid } from './school-card.js';
import { initSearch } from './search.js';

function init() {
  const grid = document.getElementById('cardGrid');
  if (!grid) return;

  // 初始渲染全部院校
  renderCardGrid(SCHOOLS, grid);

  // 初始化搜索
  initSearch(SCHOOLS, (filtered, query) => {
    renderCardGrid(filtered, grid, query);
  });
}

// 页面加载完成后初始化
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
