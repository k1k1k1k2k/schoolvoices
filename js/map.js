/* ============================================
   学长说 SchoolVoices — map.js
   高德地图懒加载初始化
   ============================================ */

/** 高德地图配置（部署前请替换为你的 key） */
const AMAP_CONFIG = {
  key: 'YOUR_AMAP_KEY',
  securityJsCode: 'YOUR_SECURITY_CODE',
};

/**
 * 懒加载高德地图 SDK 并初始化
 * @param {string} containerId - 地图容器 ID
 * @param {number} lng - 经度
 * @param {number} lat - 纬度
 * @param {string} schoolName - 学校名称
 */
export function initMap(containerId, lng, lat, schoolName) {
  const container = document.getElementById(containerId);
  if (!container) return;

  // 检查坐标有效性（中国范围粗略校验）
  if (!lng || !lat || lng < 70 || lng > 140 || lat < 15 || lat > 55) {
    container.innerHTML = '<div class="map-placeholder">📍 暂无位置信息</div>';
    return;
  }

  // 如果 key 未配置，显示占位
  if (!AMAP_CONFIG.key || AMAP_CONFIG.key === 'YOUR_AMAP_KEY') {
    container.innerHTML = `
      <div class="map-placeholder" style="flex-direction:column;gap:8px;">
        <span>🗺️</span>
        <span>地图需要配置高德 API Key</span>
        <span style="font-size:12px;color:var(--color-text-muted);">${schoolName} · ${lng}, ${lat}</span>
      </div>`;
    return;
  }

  // 设置安全配置（必须在加载 SDK 前设置）
  window._AMapSecurityConfig = {
    securityJsCode: AMAP_CONFIG.securityJsCode,
  };

  // 显示加载状态
  container.innerHTML = '<div class="map-placeholder">⏳ 地图加载中...</div>';

  const script = document.createElement('script');
  script.src = `https://webapi.amap.com/maps?v=2.0&key=${AMAP_CONFIG.key}`;

  script.onload = () => {
    try {
      const map = new window.AMap.Map(containerId, {
        zoom: 15,
        center: [lng, lat],
        viewMode: '2D',
      });

      // 添加学校标记
      const marker = new window.AMap.Marker({
        position: [lng, lat],
        title: schoolName,
      });
      map.add(marker);

      // 点击标记弹出信息窗
      marker.on('click', () => {
        const infoWindow = new window.AMap.InfoWindow({
          content: `<div style="padding:8px 12px;font-size:14px;font-family:var(--font-family);">
            <strong>${schoolName}</strong>
          </div>`,
          offset: new window.AMap.Pixel(0, -30),
        });
        infoWindow.open(map, marker.getPosition());
      });

      // 自动打开信息窗
      setTimeout(() => {
        marker.emit('click');
      }, 500);
    } catch (err) {
      console.error('地图初始化失败:', err);
      container.innerHTML = '<div class="map-placeholder">地图加载失败，请稍后重试</div>';
    }
  };

  script.onerror = () => {
    container.innerHTML = '<div class="map-placeholder">地图加载失败，请检查网络连接</div>';
  };

  document.head.appendChild(script);
}
