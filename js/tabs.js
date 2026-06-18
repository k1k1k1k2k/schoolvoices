/* ============================================
   学长说 SchoolVoices — tabs.js
   Tab 切换控制器
   ============================================ */

export class TabController {
  /**
   * @param {HTMLElement} container - tabs 的父容器
   */
  constructor(container) {
    this.container = container;
    this.buttons = [...container.querySelectorAll('[data-tab]')];
    this.panels = [...container.querySelectorAll('[data-panel]')];

    if (this.buttons.length === 0) return;

    this.activeTab = null;
    this.init();
  }

  init() {
    // 绑定点击事件
    this.buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.tab;
        this.showTab(tab);
      });
    });

    // 从 URL hash 恢复 tab（例如 school.html?id=xx#canteen）
    const hash = window.location.hash.slice(1);
    const initialTab = hash && this.buttons.find(b => b.dataset.tab === hash)
      ? hash
      : this.buttons[0].dataset.tab;

    this.showTab(initialTab, false);

    // 监听 hash 变化（浏览器前进/后退）
    window.addEventListener('hashchange', () => {
      const newHash = window.location.hash.slice(1);
      if (newHash && this.buttons.some(b => b.dataset.tab === newHash)) {
        this.showTab(newHash, false);
      }
    });
  }

  /**
   * 切换到指定 tab
   * @param {string} tab - tab 名称
   * @param {boolean} updateHash - 是否更新 URL hash（默认 true）
   */
  showTab(tab, updateHash = true) {
    if (tab === this.activeTab) return;

    // 更新按钮状态
    this.buttons.forEach(b => {
      const isActive = b.dataset.tab === tab;
      b.classList.toggle('active', isActive);
      b.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });

    // 更新面板显示
    this.panels.forEach(p => {
      const isTarget = p.dataset.panel === tab;
      p.hidden = !isTarget;
    });

    this.activeTab = tab;

    // 同步 URL hash
    if (updateHash) {
      history.replaceState(null, '', `#${tab}`);
    }

    // 触发切换完成事件
    this.container.dispatchEvent(new CustomEvent('tabchange', {
      detail: { tab },
      bubbles: true
    }));
  }
}
