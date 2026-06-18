/* ============================================
   学长说 SchoolVoices — search.js
   搜索过滤逻辑
   ============================================ */

import { debounce } from './utils.js';

/**
 * 初始化搜索功能
 * @param {Array} schools - 完整院校数据
 * @param {Function} onResults - 结果回调 (filteredSchools, query)
 */
export function initSearch(schools, onResults) {
  const input = document.getElementById('searchInput');
  if (!input) return;

  const handleSearch = debounce((query) => {
    const normalized = query.trim().toLowerCase();

    if (!normalized) {
      onResults(schools, '');
      return;
    }

    const filtered = schools.filter(school => {
      // 搜索校名
      if (school.name.toLowerCase().includes(normalized)) return true;

      // 搜索标签（985、211、省份等）
      if (school.tags.some(t => t.toLowerCase().includes(normalized))) return true;

      // 搜索地址
      if (school.info?.address?.toLowerCase().includes(normalized)) return true;

      return false;
    });

    onResults(filtered, normalized);
  }, 300);

  input.addEventListener('input', (e) => {
    handleSearch(e.target.value);
  });

  // 也支持即时搜索（输入框获得焦点时如果已有内容就搜）
  input.addEventListener('focus', () => {
    if (input.value.trim()) {
      handleSearch(input.value);
    }
  });

  // 清空按钮（按 Escape 清空）
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      input.value = '';
      onResults(schools, '');
      input.blur();
    }
  });
}
