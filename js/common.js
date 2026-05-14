// shop-html 公共工具函数

const Util = {
  // 价格：分 → 元
  formatPrice(cents) {
    return (cents / 100).toFixed(2);
  },

  // 获取URL参数
  getParam(key) {
    const params = new URLSearchParams(window.location.search);
    return params.get(key);
  },

  // Toast提示
  showToast(msg, duration = 2000) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = msg;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), duration);
  },

  // 防抖
  debounce(fn, delay = 300) {
    let timer;
    return function (...args) {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, args), delay);
    };
  },

  // 更新Header购物车徽标
  updateCartBadge() {
    const badge = document.querySelector('.cart-badge');
    if (!badge) return;
    const count = Cart.count();
    badge.textContent = count > 0 ? count : '';
  },

  // 生成简易唯一ID
  uid() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  },

  // 获取分类名列表
  getCategories() {
    if (typeof PRODUCTS === 'undefined') return [];
    return [...new Set(PRODUCTS.map((p) => p.category))];
  }
};

// 页面加载时更新购物车徽标
document.addEventListener('DOMContentLoaded', () => {
  Util.updateCartBadge();
});

// 监听跨标签页storage变化
window.addEventListener('storage', (e) => {
  if (e.key === 'shop_cart') {
    Util.updateCartBadge();
  }
});
